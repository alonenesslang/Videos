---
name: "particle-fluid-60fps-video"
description: "当需要制作、精修或重制真 60fps 3D 粒子流体/细沙动效宣传视频（含去重帧光流补帧、像素采样粒子流体转场、色温排雷、片尾光环同步细沙消散与拼图 QA 验收）时使用。"
---
# 60fps 粒子流体宣传视频效果实现指南

适用于把多幕素材或参考风格制作、精修或重制成**真 60fps、无缝粒子流体转场、色彩统一、片尾同步细沙消散**的高质感宣传视频。可用于 3D 粒子流体、金属或矿物质感主体、几何光环，以及主体碎成细沙后重新聚合的画面。

本指南的默认参数适用于近黑背景上的发光主体。像素类参数（抖动、散射、速度）以项目实际分辨率记录；更换分辨率时按比例缩放。下文标注“建议”的数值是便于起步的补充默认值，可按素材调整；未标注的核心参数先按原值使用，再根据检查结果微调。

## 0. 开工准备与总体顺序

### 0.1 需要准备的内容

- 各幕原始素材、分镜或节奏表、音乐，以及字幕文本。保留原始素材，所有处理都在项目副本上进行。
- 交付规格：分辨率、画幅、总时长、字幕语言。宽和高取偶数，以兼容 \`yuv420p\`。
- 工具：FFmpeg / FFprobe，以及 Python（NumPy、Pillow）。先运行 \`ffmpeg -hide_banner -h filter=minterpolate\`，确认当前 FFmpeg 支持光流补帧。
- 固定随机种子，并把种子写入项目记录，保证同一帧重复渲染结果一致。

建议按下面的目录组织项目，各幕、各子段单独存放：

~~~text
project/
├── source/                 # 原始素材副本
├── decoded/scene01/        # 解码后的 RGB PNG 序列
├── segments/scene01_01/    # 去重后的连续编号帧
├── master/                 # CRF 12 中间母带
├── transitions/            # 转场与片尾的 60fps 帧序列
├── qa/                     # 校验拼图和检测记录
├── timeline.json           # 帧号、分段、色板、随机种子
└── final/                  # 最终交付文件
~~~

### 0.2 处理顺序

1. 锁定全片主色板、字幕规范和音乐节拍。
2. 逐幕检查色彩与瑕疵，单独修复有问题的幕。
3. 按节奏拆分子段，逐帧去重，再用双向光流补到 60fps。
4. 在 60fps 时间线上制作像素采样细沙转场和片尾同步消散。
5. 在同一条 60fps 时间线上叠加字幕，对齐音乐和音频淡出。
6. 导出三类校验拼图，修正问题后压制终版，再对终版做封装和画面复核。

先修色彩和瑕疵，再补帧。否则划痕、白噪点会被光流扩散到相邻的插值帧，修复范围更大。原生以 60fps 渲染且每帧都有真实运动的画面，不必再走一遍光流补帧。

### 0.3 时间线记录

统一用整数帧号记录时间，帧号从 0 开始，区间采用左闭右开 \`[start, end)\`。60fps 下每帧约 16.667 ms。

- 每个边界用累计时间换算：\`boundary = round(time_seconds * 60)\`，该段帧数等于相邻边界之差。不要把每段分别取整后的结果累加，避免累计误差。
- 在 \`timeline.json\` 中记录每幕起止帧、每个转场起止帧、片尾开始消散帧、画面纯黑帧、色板和随机种子。
- 转场如果占用相邻两幕的时间，要提前确定是从两幕中截取重叠时间，还是额外插入转场。两种方式只能选一种，并据此计算总时长。

## 1. 真 60fps 流畅度：去重帧 + 分段双向光流补帧

### 1.1 重复帧从哪里来

很多生成视频或外源素材虽然封装为 24/30fps，甚至封装为 60fps，内部仍藏着周期性重复帧。常见原因：

- **生成模型的实际运动帧率较低**：导出时复制帧，把文件补到标称帧率。
- **帧率转换**：24fps 转到 30fps 或 60fps 时采用 3:2 节奏，部分帧被重复显示。
- **变速或停顿**：慢放、变速、时间重映射会重复已有帧。
- **多次转码或拼接**：不同来源的片段混在一起，重复规律会随片段变化。

封装信息只能说明文件每秒存了多少帧，不能说明这些帧是否都有新的运动。直接用 \`-r 60\` 或 \`fps=60\` 改帧率，只会继续复制帧；不先去重就做光流补帧，算法会在重复帧之间估计出静止，再在下一组变化帧上突然移动，形成周期性顿挫。

### 1.2 解码与逐帧检测

先把素材解码为无损 RGB PNG，保留原有帧，不在解码阶段转换帧率：

~~~bash
mkdir -p decoded/scene01
ffprobe -v error -select_streams v:0 \
  -show_entries stream=width,height,r_frame_rate,avg_frame_rate,nb_frames,duration,pix_fmt \
  -of default=noprint_wrappers=1 source/scene01.mp4

ffmpeg -i source/scene01.mp4 -map 0:v:0 -fps_mode passthrough \
  -pix_fmt rgb24 -start_number 1 decoded/scene01/f_%04d.png
~~~

计算相邻帧在 0–255 数值范围内的平均绝对像素差：

~~~text
diff = mean(abs(cur - prev))
~~~

必须先转成浮点数或有符号整数再相减。直接对 \`uint8\` 相减会发生回绕，得到错误差值。

| 片段类型 | 去重阈值 | 使用说明 |
|---|---|---|
| 常规运动段 | \`1.1–1.2\` | 差值低于阈值视为重复帧或仅有压缩噪声的帧 |
| 极缓微动段 | \`0.5–0.8\` | 保留缓慢漂移、呼吸式悬停等细小变化 |
| 有意设计的静止画面 | 不机械删除 | 保留计划中的停留时长，见下文 |

阈值是起点。先输出整段差值曲线或列表，观察低值是否周期性出现，再抽取阈值附近的帧对比。

检测时建议把当前帧与**上一张保留帧**比较，而不是只与紧邻的上一张原始帧比较。缓慢运动中，连续多帧每次只变化一点，如果只比较相邻原始帧，可能把整段微动全部删掉；与上一张保留帧比较，累积变化达到阈值时就会保留。

全画面平均值可能掩盖局部运动：大面积黑色背景中只有一个小主体在动时，平均值会偏低。遇到这种情况，同时计算前景区域的差值，或查看分块差值，确认后再决定是否删除。反过来，压缩噪点、闪烁或颗粒可能让实际重复的画面差值偏高，应结合目视判断。

### 1.3 按节奏拆分子段

若单幕内既有快动作又有缓动悬停，把该幕拆成子段，分别选择阈值去重。拆分位置优先选在动作速度变化、方向改变或音乐节拍处；不同镜头之间必须拆开，不能让光流跨越镜头切换。

每个子段反推真实输入帧率：

~~~text
infps = unique_frames / target_dur
target_frames = round(end_time * 60) - round(start_time * 60)
~~~

其中 \`unique_frames\` 是去重后、补尾帧之前的帧数，\`target_dur\` 是该子段在成片中应占的秒数。例如某子段目标时长 2 秒，去重后保留 36 帧，则 \`infps = 18\`，目标输出为 120 帧。

- 始终保留每个子段的首帧和尾帧，保证与前后子段、转场的画面衔接。
- 相邻子段使用不重叠的原始帧区间。若两段共享一个边界画面，只让其中一段输出该画面。
- 去重后重新连续编号为 \`f_0001.png\`、\`f_0002.png\`……，FFmpeg 图像序列遇到编号缺口会提前停止。
- 有意的静止停留不要强行拉长成运动。可把停留段单独拆出，在 60fps 时间线上保持该画面；若画面中的其他元素仍在动，只对运动部分补帧。
- 子段只有 1 帧时，直接在 60fps 时间线上保持该帧到目标长度；只有 2 帧时先检查插值结果，必要时与相邻同节奏子段合并。

下面的脚本处理一个已经拆好的子段。把该子段的原始帧单独放入一个目录，运行后得到连续编号的保留帧和帧号记录：

~~~python
from pathlib import Path
import json
import shutil
import numpy as np
from PIL import Image

def dedupe(src_dir, dst_dir, target_dur, threshold=1.15):
    src = sorted(Path(src_dir).glob("f_*.png"))
    if not src:
        raise ValueError("没有输入帧")
    dst = Path(dst_dir)
    dst.mkdir(parents=True, exist_ok=True)
    if any(dst.iterdir()):
        raise ValueError("输出目录必须为空，避免混入旧帧")

    def load(p):
        return np.asarray(Image.open(p).convert("RGB"), dtype=np.float32)

    kept = [0]
    prev = load(src[0])
    records = []
    for i in range(1, len(src)):
        cur = load(src[i])
        diff = float(np.mean(np.abs(cur - prev)))
        keep = diff >= threshold or i == len(src) - 1
        records.append({"frame": i, "diff": round(diff, 4), "kept": keep})
        if keep:
            kept.append(i)
            prev = cur

    for n, i in enumerate(kept, start=1):
        shutil.copy2(src[i], dst / f"f_{n:04d}.png")
    for k in range(1, 3):  # 末尾多复制 2 帧尾帧
        shutil.copy2(src[kept[-1]], dst / f"f_{len(kept) + k:04d}.png")

    info = {
        "unique_frames": len(kept),
        "infps": len(kept) / target_dur,
        "kept_indices": kept,
        "threshold": threshold,
        "differences": records,
    }
    (dst.parent / f"{dst.name}_dedupe.json").write_text(
        json.dumps(info, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    return info
~~~

强制保留的尾帧如果与前一张保留帧几乎相同，结尾可能出现短暂停留。若该尾帧只是重复帧，可在确认不影响转场衔接的前提下，检查是否需要保留；不要为了消除这一处而改变整段时长。

### 1.4 补尾帧与双向光流补帧

每个子段末尾多复制 **2 帧尾帧**，防止光流插值丢掉最后几帧。这两帧不计入 \`unique_frames\`，也不改变 \`infps\`。输出时用 \`-frames:v\` 精确限制为目标帧数，多出的尾帧会被截掉。

~~~bash
ffmpeg -framerate <infps> -i f_%04d.png \
  -vf "minterpolate=fps=60:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1,format=yuv420p" \
  -frames:v <target_frames> -c:v libx264 -crf 12 -preset fast out_60.mp4
~~~

例如：

~~~bash
ffmpeg -framerate 18 -i f_%04d.png \
  -vf "minterpolate=fps=60:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1,format=yuv420p" \
  -frames:v 120 -c:v libx264 -crf 12 -preset fast out_60.mp4
~~~

| 参数 | 作用 |
|---|---|
| \`-framerate <infps>\` | 放在输入之前，指定去重后图像序列的输入帧率；可写成 \`36/2\` 这样的分数 |
| \`fps=60\` | 输出每秒 60 帧 |
| \`mi_mode=mci\` | 使用运动补偿插值，沿估计的运动轨迹生成中间画面；\`dup\` 只复制帧，\`blend\` 只混合帧，容易产生重影 |
| \`mc_mode=aobmc\` | 自适应重叠块运动补偿，减轻分块边界和块状变形 |
| \`me_mode=bidir\` | 双向运动估计，同时参考前后帧的运动，改善遮挡边缘和快速运动处的插值 |
| \`vsbmc=1\` | 启用可变尺寸块运动补偿，让细节区域和边缘使用更合适的块大小 |
| \`format=yuv420p\` | 统一中间文件的像素格式 |
| \`-frames:v <target_frames>\` | 精确控制输出帧数 |
| \`-c:v libx264 -crf 12 -preset fast\` | 生成高质量中间母带，减少后续合成、再次编码造成的细节损失；文件较大是正常现象 |

光流补帧较慢，先用一个有代表性的短子段试跑，确认参数和画面后再处理全片。每个子段输出后立即检查实际帧数：

~~~bash
ffprobe -v error -select_streams v:0 -count_frames \
  -show_entries stream=nb_read_frames,r_frame_rate,avg_frame_rate,duration \
  -of default=noprint_wrappers=1 out_60.mp4
~~~

如果输出帧数不足，回到该子段检查输入编号、\`infps\` 和尾帧，不要直接用复制帧把缺的部分补齐。若插值在细线、遮挡边缘或快速旋转处产生扭曲，缩短子段、调整分段点，或把这一小段改为原生 60fps 渲染。

### 1.5 原生 60fps 时间线铁律

- 转场桥接、粒子运动、字幕动效、光环动画和片尾消散全部在 60fps 时间线上逐帧计算和渲染。
- 动画位置按 \`time = frame / 60\` 计算。速度使用每秒为单位，不要把按 30fps 调好的“每帧位移”原样搬到 60fps，否则速度会翻倍。
- 拼接前统一所有片段的分辨率、帧率、像素格式和时间基。建议逐段解码后在统一时间线上合成，或使用 \`concat\` 滤镜重新编码。
- 不在低帧率成片上硬拉帧率，也不要对已经合成好字幕和粒子的成片再次做全片光流补帧。
- 检查时同时看文件帧率和实际画面变化。有意停留的画面允许重复，运动中的画面不应出现周期性停顿。

## 2. 无缝细沙粒子流体转场（告别黑切与重影）

### 2.1 为什么使用粒子流体

- **黑切**会突然中断画面和运动，打断沉浸感。
- **普通线性叠化**会让两幕完整画面同时半透明地叠加，主体轮廓不同的时候容易出现双曝光、重影和灰尘鬼影。
- **像素采样粒子流体**把上一幕的真实像素变成细沙，沿连续轨迹流动，再聚合成下一幕。转场期间画面仍由同一批有颜色、有运动方向的颗粒构成，材质和色调保持一致。

### 2.2 前景粒子采样

1. 取上一幕尾帧 \`A\` 与下一幕首帧 \`B\`。两帧必须与最终时间线中紧邻转场的画面完全一致，并已完成色彩修复。优先从无损帧或 CRF 12 母带提取。
2. 对 0–255 的 RGB 值，选取 \`max(R, G, B) > 6\` 的前景像素。使用最大通道值可以保留较暗但饱和的彩色细节；若只用加权亮度，深蓝、深红等暗色可能被漏掉。
3. 采样约前景像素数量 \`1.15×\` 的粒子。可以先覆盖全部前景像素，再随机补采约 15%，使颗粒更密、边缘更自然。
4. 给每颗粒子附加 \`±0.45px\` 的亚像素抖动，颜色保留该像素的原始 RGB。
5. \`A\` 和 \`B\` 分别采样。两者前景面积不同，粒子数量可以不同，下一步再做映射。

前景像素很多时，\`1.15×\` 会产生数百万粒子。此时可先按均匀网格或随机方式降低两帧的采样密度，并在项目记录中写明；先用单帧测试内存和渲染时间。若背景不是近黑色，或背景本身有较亮纹理，应先提供前景遮罩，不能直接套用阈值 6。若某一帧完全没有前景，停止并检查该帧，避免空数组导致渲染失败。

### 2.3 空间近邻排序匹配

随机配对会让粒子满屏乱飞、轨迹大量交叉。用联合空间秩让相邻颗粒成群流动：

~~~text
score = rank(x) * 1.0 + rank(y) * 0.72
~~~

- \`rank(x)\`、\`rank(y)\` 分别是粒子按横坐标、纵坐标排序后的名次。建议把名次归一化到 0–1，使不同数量的粒子可以比较。
- 横向权重为 \`1.0\`，纵向权重为 \`0.72\`，整体上从左到右推进，同时兼顾上下位置。
- 对 \`A\`、\`B\` 的粒子分别按 \`score\` 排序。
- 以 \`A\` 的排序结果为基准，把第 \`i\` 颗粒子按索引线性映射到 \`B\`：

~~~text
u = i / (N_A - 1)                 # N_A > 1；只有一颗粒子时 u = 0
j = u * (N_B - 1)
j0 = floor(j)
j1 = min(j0 + 1, N_B - 1)
w = j - j0
target = (1 - w) * B[j0] + w * B[j1]
~~~

目标坐标 \`(tbx, tby)\` 和目标颜色 \`tbc\` 都用同一组索引和权重插值。若 \`B\` 的粒子明显多于 \`A\`，只从 \`A\` 映射可能漏掉 \`B\` 的部分细节；可增加 \`A\` 的采样数量，或让转场粒子总数至少覆盖两帧中较大的一方。增加粒子时，从原有采样中补充，并保持颜色来自真实像素。

### 2.4 错峰缓动、旋涡与离散漂移

设转场归一化时间为 \`t ∈ [0, 1]\`。渲染第 \`k\` 帧、共 \`N\` 帧时，取 \`t = k / (N - 1)\`，确保首帧为 0、末帧为 1。

给每颗粒子分配固定的随机相位 \`phase ∈ [0, 1]\`：

~~~text
local = clip((t - 0.06 - 0.16 * phase) / 0.72, 0, 1)
e = local^2 * (3 - 2 * local)
env = sin(π * e)
~~~

- \`0.06\`：转场开始后短暂保持原画面。
- \`0.16 * phase\`：粒子错峰起步，最早在 \`t = 0.06\`，最晚在 \`t = 0.22\` 开始。
- \`0.72\`：每颗粒子的运动时长；最早在 \`t = 0.78\` 到达，最晚在 \`t = 0.94\` 到达。
- \`smoothstep\`：起止速度为零，避免突然启动或停止。
- \`env\`：起点和终点为 0，中段最大，保证附加扰动不会破坏起止画面。

先计算基础位置和颜色：

~~~text
base = (1 - e) * A_position + e * B_position
color = (1 - e) * A_color + e * tbc
~~~

再叠加旋涡和散射。下面是一种可直接实现的补充算法，其中旋涡角按弧度解释：

~~~text
angle = swirl * env                 # swirl ≈ 0.35
rotated = center + Rotate(base - center, angle)
position = rotated + direction * scatter * env   # scatter ≈ 18px
~~~

\`center\` 可取两帧前景质心之间随时间插值的位置。每颗粒子的 \`direction\` 在初始化时随机生成并固定，不要每帧重新随机，否则会出现闪烁。若旋涡方向与前后镜头的运动方向相反，可统一取负号，但全片同类转场保持一致。

### 2.5 平均叠加渲染（Average Splat）

落入同一像素的粒子按颜色求**均值**，不要把颜色相加。粒子在中段聚集时，加法叠加会迅速超过 255，造成过曝发白。

~~~text
sum[y, x]   += color
count[y, x] += 1
result[y, x] = sum[y, x] / count[y, x]    # count > 0
~~~

- 使用浮点累加缓冲区，最后再裁剪到 0–255 并转换格式。
- 没有粒子落入的像素保持黑色背景；如果项目有独立背景层，则保留对应背景。
- 粒子坐标落到画面外时直接丢弃，不能让负坐标回绕到画面另一侧。
- 需要更柔和的颗粒时，可用双线性权重把粒子分散到周围 4 个像素，再除以权重总和。无论用哪种方式，都要保持加权平均。

### 2.6 首尾各 10% 与原始底片咬合

首尾各 10% 时长用 \`smoothstep\` 平滑混入原始 \`A\` / \`B\` 底片：

~~~text
S(x) = x^2 * (3 - 2*x)，x 先限制在 [0, 1]

0 ≤ t < 0.1：
    frame = (1 - S(t / 0.1)) * A + S(t / 0.1) * particles
0.1 ≤ t ≤ 0.9：
    frame = particles
0.9 < t ≤ 1：
    frame = (1 - S((t - 0.9) / 0.1)) * particles + S((t - 0.9) / 0.1) * B
~~~

这里的局部混合只用于让粒子画面与单张原始底片衔接，不是让 \`A\` 和 \`B\` 两张完整画面互相叠化。\`t = 0\` 时输出必须等于 \`A\`，\`t = 1\` 时必须等于 \`B\`。如果转场期间前后两幕本身仍在运动，应使用对应时刻的连续底片，并确保粒子端点与这些底片一致。

### 2.7 参考实现

~~~python
import numpy as np

def smoothstep(x):
    x = np.clip(x, 0.0, 1.0)
    return x * x * (3.0 - 2.0 * x)

def sample_foreground(img, rng):
    ys, xs = np.nonzero(img.max(axis=2) > 6)
    if len(xs) == 0:
        raise ValueError("没有检测到前景像素")
    extra = rng.integers(0, len(xs), size=max(1, round(len(xs) * 0.15)))
    idx = np.concatenate([np.arange(len(xs)), extra])
    pos = np.stack([xs[idx], ys[idx]], axis=1).astype(np.float32)
    pos += rng.uniform(-0.45, 0.45, size=pos.shape).astype(np.float32)
    return pos, img[ys[idx], xs[idx]].astype(np.float32)

def spatial_order(pos):
    n = len(pos)
    denom = max(n - 1, 1)
    rx = np.empty(n, dtype=np.float32)
    ry = np.empty(n, dtype=np.float32)
    rx[np.argsort(pos[:, 0], kind="stable")] = np.arange(n) / denom
    ry[np.argsort(pos[:, 1], kind="stable")] = np.arange(n) / denom
    return np.argsort(rx * 1.0 + ry * 0.72, kind="stable")

def average_splat(pos, color, width, height):
    x = np.rint(pos[:, 0]).astype(np.int64)
    y = np.rint(pos[:, 1]).astype(np.int64)
    ok = (x >= 0) & (x < width) & (y >= 0) & (y < height)
    idx = y[ok] * width + x[ok]
    count = np.bincount(idx, minlength=width * height)
    out = np.zeros((width * height, 3), dtype=np.float32)
    for c in range(3):
        total = np.bincount(idx, weights=color[ok, c], minlength=width * height)
        np.divide(total, count, out=out[:, c], where=count > 0)
    return out.reshape(height, width, 3)

def prepare_transition(A, B, seed=0):
    rng = np.random.default_rng(seed)
    pa, ca = sample_foreground(A, rng)
    pb, cb = sample_foreground(B, rng)
    oa, ob = spatial_order(pa), spatial_order(pb)
    pa, ca, pb, cb = pa[oa], ca[oa], pb[ob], cb[ob]

    n = len(pa)
    j = np.linspace(0, len(pb) - 1, n)
    j0 = np.floor(j).astype(np.int64)
    j1 = np.minimum(j0 + 1, len(pb) - 1)
    w = (j - j0).astype(np.float32)[:, None]
    target_p = (1 - w) * pb[j0] + w * pb[j1]
    target_c = (1 - w) * cb[j0] + w * cb[j1]

    theta = rng.uniform(0, 2 * np.pi, n)
    direction = np.stack([np.cos(theta), np.sin(theta)], axis=1).astype(np.float32)
    return dict(pa=pa, ca=ca, pb=target_p, cb=target_c,
                phase=rng.random(n, dtype=np.float32)[:, None],
                direction=direction,
                center_a=pa.mean(axis=0), center_b=pb.mean(axis=0))

def render_transition(A, B, d, t, swirl=0.35, scatter=18.0):
    if t <= 0:
        return A.copy()
    if t >= 1:
        return B.copy()
    local = np.clip((t - 0.06 - 0.16 * d["phase"]) / 0.72, 0, 1)
    e = smoothstep(local)
    env = np.sin(np.pi * e)
    base = (1 - e) * d["pa"] + e * d["pb"]
    color = (1 - e) * d["ca"] + e * d["cb"]
    center = (1 - t) * d["center_a"] + t * d["center_b"]
    angle = swirl * env[:, 0]
    v = base - center
    cs, sn = np.cos(angle), np.sin(angle)
    rotated = np.stack([v[:, 0] * cs - v[:, 1] * sn,
                        v[:, 0] * sn + v[:, 1] * cs], axis=1) + center
    pos = rotated + d["direction"] * scatter * env
    h, w = A.shape[:2]
    frame = average_splat(pos, color, w, h)
    if t < 0.1:
        k = float(smoothstep(t / 0.1))
        frame = (1 - k) * A + k * frame
    elif t > 0.9:
        k = float(smoothstep((t - 0.9) / 0.1))
        frame = (1 - k) * frame + k * B
    return np.clip(np.rint(frame), 0, 255).astype(np.uint8)
~~~

### 2.8 转场接入时间线

- 先渲染 \`t = 0、0.1、0.25、0.5、0.75、0.9、1\` 的预览，确认形状、颜色和运动方向，再渲染全部帧。
- 转场首帧和尾帧若与正片重复放置，会多出停顿。接入时明确去重：可以让转场替代上一幕尾帧和下一幕首帧，或在转场中省去重复端点，并同步更新总帧数。
- 音乐重拍建议对齐粒子扩散到聚合之间的视觉峰值，通常在转场中段。

## 3. 全片色温统一与局部瑕疵治理

### 3.1 开工前锁定主色板

选定一张合格的代表性画面作为全片色彩基准，记录以下内容：

| 项目 | 要锁定的内容 |
|---|---|
| 暗部黑位 | 背景应为纯黑还是保留极暗纹理；允许的最低亮度；暗部是否带有主题色偏 |
| 主体材质反光 | 主体固有色、金属或非金属反光的颜色、高光强度和允许的高光范围 |
| 主题发光色温 | 主发光色、辅助发光色、光晕范围；全片使用同一组色值 |
| 中间调与对比度 | 中间调的明暗分布、对比曲线，避免各幕明暗跳变 |
| 细沙颗粒 | 颗粒大小、密度、颜色和亮度范围 |
| 色彩管理 | 统一使用 RGB 工作空间；交付 SDR 视频时建议统一为 BT.709，并标明色彩范围 |

把色板写入项目记录。后续每一幕都与基准画面并排比较，不只单独看一幕。

### 3.2 单幕隔离诊断

逐幕抽取开头、中间、结尾和运动最强的画面。发现异常时，把该幕单独拆出，先判断问题属于哪一类：

| 现象 | 诊断方法 | 修复方法 |
|---|---|---|
| 色温偏暖或偏冷 | 与基准幕并排比较中性区域、主体反光和发光区域；分别查看 R、G、B 通道均值及直方图 | 对该幕做分通道增益或曲线调整。偏暖通常表现为 R 偏高、B 偏低；小幅降低 R 或提高 B，逐步复检 |
| 暗部泛灰 | 检查背景区域的 RGB 分布；原本应为黑的区域整体高于黑位，或直方图暗部被抬起 | 重新设定该幕黑位，把低于黑位的背景压回纯黑，并在暗部重建细沙纹理 |
| 高频白色噪点、划痕 | 查看全尺寸单帧和连续帧；区分只出现一两帧的闪点、固定位置的划痕和随主体移动的正常高光 | 用时间邻域或空间邻域修复局部区域，保留主体边缘和正常高光 |

通道重校的建议流程：

1. 在当前幕和基准幕中选取同类区域，例如背景、主体中间调、发光区域。
2. 比较各区域的通道比例，计算初始修正量。
3. 使用 \`colorbalance\`、\`curves\` 或 NumPy 对 RGB 通道做小幅调整。每次只改一项，避免同时大幅改变饱和度、对比度和色温。
4. 修正参数固定应用于整幕；如果同一幕内色温持续变化，再拆成更短的子段，或对参数做平滑插值，避免闪烁。
5. 与前后幕并排检查，确认主体材质和主题发光色没有被改掉。

暗部细沙重塑的建议流程：

1. 根据当前幕背景测量黑位 \`black\`。把 RGB 转为浮点数后，按 \`clip((rgb - black) / (255 - black), 0, 1)\` 重新映射；需要保留高光时，只对暗部应用平滑权重。
2. 用主体或前景遮罩保护主体细节，避免把暗色材质一起压没。
3. 在需要保留质感的暗部区域，用固定种子生成细小颗粒，颜色取主题色的低亮度版本。
4. 颗粒应随主体或背景运动保持时间连续性。不要每帧生成完全独立的强噪声。
5. 最外缘和最终应为纯黑的背景仍保持 \`#000000\`。

白色噪点和划痕的修复：

- 短暂闪点：比较前后帧，用相邻正常帧的对应区域替换，注意运动补偿或选择主体变化很小的帧。
- 细小静态噪点：对局部使用小范围中值滤波，只替换检测到的异常像素。
- 较长划痕：逐段确定范围，使用局部修补；不要对整幅画面做强模糊。
- 修复后连续播放，确认没有留下涂抹痕迹、闪烁或缺失的边缘。

该幕合格后再进入 60fps 补帧与拼接。不要靠全片滤镜遮掩单幕问题，因为这会破坏原本正常的幕。

### 3.3 字幕层级、字距与安全边距

- 所有字幕在统一的 60fps 时间线上渲染，入场、停留和退场都按帧计算。
- 建立固定的文字层级：主标题、副标题、正文或说明字幕。每层固定字体、字号、字重、颜色和行距，全片不随意更换。
- 字距保持克制统一。中文正文使用正常字距；只有短标题可适度增加字距。逐字检查换行，避免把词语拆开或让标点出现在行首。
- 建议安全边距：横屏和竖屏的四周至少保留画面宽度或高度的 5%；面向竖屏平台时，额外避开顶部状态栏、底部描述区和右侧按钮区。项目或平台有更严格要求时，以该要求为准。
- 字幕避开主体、光环中心和粒子密集区域。背景复杂时使用轻微阴影或局部暗色衬底，保证对比度。
- 字幕停留时间要足够读完。转场期间尽量减少同时出现的文字，避免文字与两幕主体交叉。
- 片尾文字属于需要同步退场的视觉元素。确定它是随主体一起化成细沙，还是在消散开始前已经退场，不能在画面归黑后残留。

## 4. 片尾主体与几何光环同步消散

结尾不能出现“主体已经散开，但装饰光环、背景光效或文字还僵硬停留”的割裂感。开始片尾前，列出所有仍可见的图层：主体、几何光环、背景光效、粒子和文字。

### 4.1 确定同步起点

在主体开始爆发散开的同一帧，启动光环和其他辅助光效的腐蚀。把这一帧记为 \`end_start\`。

准备片尾时，分别保存：

- 消散开始前的完整画面，用于核对起点。
- 主体层，用于主体自身的碎裂。
- 仅含光环、背景光效等残留元素的图层，用于下面的腐蚀和微粒发射。

如果只能拿到合成后的画面，可在主体开始消散的帧上用遮罩分离主体与光效。不要等到主体已经散完，才从剩余画面开始处理光环。

### 4.2 提取亮度与计算中心

从光效层提取亮度图。可使用加权亮度：

~~~text
L = 0.2126 * R + 0.7152 * G + 0.0722 * B
~~~

对暗色但饱和的光效，也可以使用 \`max(R, G, B)\`，但同一项目内保持一致。设定一个很低的阈值去掉近黑噪声，得到有效亮像素。按亮度加权计算质心：

~~~text
cx = sum(x * L[y, x]) / sum(L[y, x])
cy = sum(y * L[y, x]) / sum(L[y, x])
r = sqrt((x - cx)^2 + (y - cy)^2)
θ = atan2(y - cy, x - cx)
r_norm = clip(r / r_max, 0, 1)
~~~

\`r_max\` 可取有效光效像素半径的最大值，或取较高分位数以减少孤立噪点的影响。若光效层完全为空，跳过光效粒子；若质心附近出现半径为 0 的粒子，为其指定一个固定的默认方向。

### 4.3 多尺度有机腐蚀遮罩

~~~text
erode_map = 0.58 * fine_noise + 0.24 * (1 - r_norm) + 0.18 * ang_wave
~~~

三个分量都归一化到 \`[0, 1]\`，权重之和为 1：

- \`fine_noise\`（0.58）：随机细沙噪点，决定主要的颗粒状破碎边缘。建议混合单像素噪点和稍大尺度的平滑噪点，让边缘既细碎又有自然团块。
- \`1 - r_norm\`（0.24）：径向权重。外沿的值较小，因此略早剥落。
- \`ang_wave\`（0.18）：角向波纹。可用 \`0.5 + 0.5 * sin(k * θ + φ)\`，其中 \`k\` 取整数，保证 \`θ\` 从 \`π\` 到 \`-π\` 时连续。

腐蚀图在片尾开始时生成一次并固定使用。设腐蚀进度为 \`p\`，从 0 增长到略大于 1：

~~~text
visible = erode_map > p
~~~

需要柔和边缘时，可在阈值附近使用很窄的过渡带；过渡带也必须在结束前完全归零。未被腐蚀的区域保留原光效，已腐蚀的区域移除原光效，并由对应位置释放的微粒接替。

### 4.4 按亮度采样并发射微粒

按亮度概率分布直接从光效像素采样约 **28,000** 颗微粒：

~~~text
P(y, x) = L[y, x] / sum(L)
~~~

记录每颗微粒的原始颜色，再轻微调整到主题发光色温，不要整体替换成单一颜色。约 **28%** 的微粒设为 **2px** 微亮火花，其余为普通细沙。火花只比原色稍亮，仍使用平均叠加或受控的亮度限制，避免聚集处发白。

每颗微粒的释放时刻严格绑定其来源像素：

~~~text
release_time = erosion_start + erode_map[y, x] * erosion_duration
~~~

释放前不显示该微粒；到达释放时刻时，来源位置开始消失，微粒从该位置出发。

| 速度分量 | 范围 | 方向 |
|---|---|---|
| 径向向外 | \`35–175 px/s\` | \`(cos θ, sin θ)\` |
| 切向旋散 | \`15–70 px/s\` | \`(-sin θ, cos θ)\`，全片统一旋转方向 |
| 轻微上浮 | \`-35 ~ -5 px/s\` | 图像坐标中负的 y 方向表示向上 |

生命周期随机取 **0.38–0.85 秒**。微粒亮度在生命周期内平滑衰减到 0。速度以像素每秒定义，位移按实际经过的秒数计算。

~~~python
def prepare_ending(light, rng, erosion_duration, count=28000):
    h, w = light.shape[:2]
    rgb = light.astype(np.float32)
    lum = rgb @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)
    lum[lum <= 6] = 0
    if lum.sum() <= 0:
        return None

    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    cx = float((xx * lum).sum() / lum.sum())
    cy = float((yy * lum).sum() / lum.sum())
    dx, dy = xx - cx, yy - cy
    radius = np.hypot(dx, dy)
    theta = np.arctan2(dy, dx)
    rmax = max(float(radius[lum > 0].max()), 1e-6)
    r_norm = np.clip(radius / rmax, 0, 1)

    fine = rng.random((h, w), dtype=np.float32)
    ang_wave = 0.5 + 0.5 * np.sin(5 * theta + 0.7)
    erode = 0.58 * fine + 0.24 * (1 - r_norm) + 0.18 * ang_wave

    prob = (lum / lum.sum()).ravel().astype(np.float64)
    prob /= prob.sum()
    idx = rng.choice(h * w, size=count, replace=True, p=prob)
    py, px = np.divmod(idx, w)
    angle = theta[py, px]
    vr = rng.uniform(35, 175, count)
    vt = rng.uniform(15, 70, count)
    vy = rng.uniform(-35, -5, count)
    vx_total = vr * np.cos(angle) - vt * np.sin(angle)
    vy_total = vr * np.sin(angle) + vt * np.cos(angle) + vy

    sparks = np.zeros(count, dtype=bool)
    sparks[rng.choice(count, size=round(count * 0.28), replace=False)] = True
    return dict(
        erode=erode,
        pos=np.stack([px, py], axis=1).astype(np.float32),
        vel=np.stack([vx_total, vy_total], axis=1).astype(np.float32),
        color=rgb[py, px],
        release=erode[py, px] * erosion_duration,
        life=rng.uniform(0.38, 0.85, count),
        sparks=sparks,
    )
~~~

渲染片尾的每一帧时：

1. 计算距消散开始的时间 \`tau\`。
2. 用腐蚀图保留尚未剥落的光效。
3. 只绘制 \`release ≤ tau < release + life\` 的微粒。
4. 微粒位置为 \`pos + vel * (tau - release)\`，颜色乘以随生命周期递减到 0 的系数。
5. 2px 火花可在相邻的 2×2 像素范围内绘制；绘制时检查边界。
6. 合成主体层、光效层和微粒层，并确认各层都在同一时间推进。

### 4.5 收进纯黑与音频淡出

- 在片尾适度延展 **+0.5 秒**，让最后一批漂浮细沙完全沉入纯黑 \`#000000\`。60fps 下这 0.5 秒对应 30 帧。
- 预先计算最后一颗微粒的消失时间：最晚释放时间加最长生命周期。延展段要覆盖剩余微粒；如果仍有残留，调整释放或衰减安排，不能在最后一帧突然切黑。
- 消散结束阶段对所有残留视觉层做平滑收束。到达纯黑点后，检查解码画面的 RGB 值；背景、光晕、字幕和粒子都必须为零。
- 音频尾音使用平滑 \`qsin\` 淡出曲线，淡出的结束点与画面首次完全纯黑的时刻严格对齐。

例如画面在第 20.0 秒开始消散，22.0 秒时主体和光效基本消失，再延展 0.5 秒，于 22.5 秒完全纯黑。若音频淡出设为 1.5 秒，则从 21.0 秒开始：

~~~bash
ffmpeg -i master/audio.wav \
  -af "afade=t=out:st=21.0:d=1.5:curve=qsin,apad" \
  -t 22.5 -ar 48000 -c:a pcm_s16le master/audio_faded.wav
~~~

如果纯黑之后还保留黑场，黑场期间音频保持静音，并把音频补齐到与视频相同的总时长。不要让音频比画面提前结束，也不要在纯黑后留下可听见的尾音。

## 5. 交付前 QA 闭环与封装验收

### 5.1 三类必做校验拼图

拼图要带帧号或时间码，按从左到右、从上到下的时间顺序排列。缩略图用于发现整体问题；发现疑点后打开对应的全尺寸单帧。

**第一类：全片时间轴拼图**

- 覆盖每一幕的开头、中间和结尾，并覆盖全片首帧和末帧。
- 检查整体色温、暗部黑位、主体材质和发光色是否一致。
- 检查构图、主体位置、字幕层级、字距和安全边距。
- 检查是否有缺幕、顺序错误、意外黑帧、白色划痕或噪点。

**第二类：每个转场节点的逐帧拼图**

- 每个转场都要做，范围包括转场前至少 2 帧、整个转场和转场后至少 2 帧。
- 逐帧检查黑闪、白闪、重影、鬼影、粒子突然跳出、中段过曝、边缘断裂和首尾跳变。
- 帧数较多时分页输出，每页建议 20–30 帧，不要通过抽帧跳过转场中间的画面。

**第三类：片尾消散逐帧拼图**

- 从主体开始消散前一直覆盖到纯黑后的画面。
- 检查主体、光环、背景光效和文字是否同步开始、同步消退。
- 检查腐蚀边缘是否自然，微粒是否从来源位置释放，是否有残留亮点或突然消失。
- 检查最后的纯黑帧，并核对音频淡出结束点。

生成拼图的示例：

~~~bash
mkdir -p qa

# 全片时间轴：每 30 帧取 1 帧，即每 0.5 秒取 1 帧
ffmpeg -i final/output.mp4 \
  -vf "select='not(mod(n,30))',scale=384:-2,tile=5x4" \
  -fps_mode vfr qa/timeline_%02d.png

# 转场逐帧：把 280 和 339 换成实际起止帧号
ffmpeg -i final/output.mp4 \
  -vf "select='between(n,280,339)',scale=384:-2,tile=5x4" \
  -fps_mode vfr qa/transition01_%02d.png

# 片尾逐帧：替换为片尾实际起止帧号
ffmpeg -i final/output.mp4 \
  -vf "select='between(n,1200,1350)',scale=384:-2,tile=5x4" \
  -fps_mode vfr qa/ending_%02d.png
~~~

需要在拼图上标注帧号且当前 FFmpeg 支持 \`drawtext\` 时，可在缩放前加入相应滤镜；也可以用 Pillow 读取导出的帧并写入帧号。记录每张拼图对应的帧号范围。时间轴抽帧不一定包含最后一帧，最后一帧要另外导出检查。

### 5.2 终版压制

从 CRF 12 母带或无损合成序列生成终版，不要从已经压缩过的交付文件再次压制。CRF 在 20–21 之间选择一个实际数值，例如 20 或 21；命令中不能写 \`20~21\`。

~~~bash
ffmpeg -i master/video_60.mp4 -i master/audio_faded.wav \
  -map 0:v:0 -map 1:a:0 \
  -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" \
  -c:v libx264 -crf 20 -maxrate 16M -bufsize 32M -preset slow \
  -r 60 -fps_mode cfr \
  -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv \
  -c:a aac -b:a 320k -ar 48000 \
  -movflags +faststart \
  final/output.mp4
~~~

- \`-crf 20\` 或 \`-crf 21\`：控制画质与体积。细沙细节多、压缩后出现块状压缩痕迹 时优先用 20。
- \`-maxrate 16M -bufsize 32M\`：限制峰值码率，避免文件过大或播放卡顿。
- \`-movflags +faststart\`：把 MP4 索引移到文件开头，便于在线播放时快速开始。
- 音视频长度应在压制前对齐。不要依赖 \`-shortest\` 掩盖长度不一致，它可能截掉片尾。
- 如果输入音频已经包含在母带中，只映射一条最终音轨，避免重复音轨。

### 5.3 使用 ffprobe 逐项验证

~~~bash
# 视频：帧率、像素格式、分辨率、帧数、时长
ffprobe -v error -select_streams v:0 \
  -show_entries stream=codec_name,width,height,r_frame_rate,avg_frame_rate,pix_fmt,nb_frames,duration,start_time,color_space,color_range \
  -of default=noprint_wrappers=1 final/output.mp4

# 单独核对两个帧率字段
ffprobe -v error -select_streams v:0 -show_entries stream=r_frame_rate \
  -of default=noprint_wrappers=1:nokey=1 final/output.mp4
ffprobe -v error -select_streams v:0 -show_entries stream=avg_frame_rate \
  -of default=noprint_wrappers=1:nokey=1 final/output.mp4

# 单独核对像素格式
ffprobe -v error -select_streams v:0 -show_entries stream=pix_fmt \
  -of default=noprint_wrappers=1:nokey=1 final/output.mp4

# 音频：编码、采样率、起点和时长
ffprobe -v error -select_streams a:0 \
  -show_entries stream=codec_name,sample_rate,channels,duration,start_time \
  -of default=noprint_wrappers=1 final/output.mp4

# 容器总时长
ffprobe -v error -show_entries format=duration,size,bit_rate \
  -of default=noprint_wrappers=1 final/output.mp4

# 完整解码，检查是否有损坏帧
ffmpeg -v error -i final/output.mp4 -f null -
~~~

验收标准：

- \`r_frame_rate = 60/1\`，\`avg_frame_rate = 60/1\`。
- \`pix_fmt = yuv420p\`。
- 实际视频帧数等于时间线计划的总帧数。元数据缺少帧数时，加 \`-count_frames\` 并查看 \`nb_read_frames\`。
- 音画时长一致，起点一致。AAC 编码可能带来极小的时长差异；以不超过 1 帧（约 0.0167 秒）作为建议容差，超出就修正。
- 分辨率和画幅符合交付要求。

检查 \`+faststart\` 是否生效，可读取 MP4 顶层数据块，确认 \`moov\` 位于 \`mdat\` 之前：

~~~python
import struct

def check_faststart(path):
    boxes = []
    with open(path, "rb") as f:
        f.seek(0, 2)
        end = f.tell()
        f.seek(0)
        while f.tell() + 8 <= end:
            start = f.tell()
            size, kind = struct.unpack(">I4s", f.read(8))
            header = 8
            if size == 1:
                size = struct.unpack(">Q", f.read(8))[0]
                header = 16
            elif size == 0:
                size = end - start
            if size < header:
                raise ValueError("无效的 MP4 数据块")
            boxes.append(kind.decode("ascii", errors="replace"))
            f.seek(start + size)
    return boxes, ("moov" in boxes and "mdat" in boxes
                   and boxes.index("moov") < boxes.index("mdat"))
~~~

纯黑检查要针对最终编码文件解码后的画面。有限范围（TV range）的 \`yuv420p\` 中，黑色对应 Y=16、Cb=128、Cr=128；全范围中黑色对应 Y=0。先确认色彩范围，再解码为 RGB 检查，不能仅凭 Y=16 判断为泛灰。

### 5.4 修正闭环

1. 记录问题所在的幕、帧号、现象和对应拼图。
2. 回到产生问题的最早环节修复：色彩问题回到单幕调色，顿挫回到去重和分段，转场问题回到采样或匹配，片尾残留回到对应图层。
3. 重新渲染受影响的片段及其相邻边界，再生成终版。
4. 对终版重新导出受影响的拼图并复查；如果改动影响时长，重新检查整条时间线和音频同步。
5. 全部通过后再交付。保留终版、时间线记录和 QA 拼图，便于复现。

### 5.5 常见踩坑排查速查表

| 现象 | 常见原因 | 处理方法 |
|---|---|---|
| 文件显示 60fps，但播放仍周期性顿挫 | 未去重就补帧，或补帧后又混入低帧率图层 | 检查相邻帧差值，按节奏分段去重；确认所有叠加层都在 60fps 渲染 |
| 缓慢运动被删成跳跃 | 微动段阈值过高，或连续微动被累计删除 | 阈值降到 \`0.5–0.8\`，与上一张保留帧比较，并检查局部前景差值 |
| 去重后几乎没有删除任何帧 | 压缩噪点使重复帧差值偏高 | 查看差值分布和前景区域，必要时只对检测用副本轻微降噪 |
| 补帧后片段变快或变慢 | \`infps\` 计算错误，或把补尾帧计入了帧数 | 用补尾帧前的唯一帧数除以目标时长重新计算 |
| 片段末尾缺帧 | 未补尾帧、图像编号中断，或输出帧数设置错误 | 补 2 帧尾帧，检查连续编号，并核对实际输出帧数 |
| 补帧画面出现扭曲、撕裂 | 子段跨越镜头切换，或存在快速运动和遮挡 | 在切换处拆分，缩短子段；严重时原生 60fps 重做该段 |
| 子段接缝处停顿或跳帧 | 边界帧重复或遗漏，分段取整累积误差 | 使用左闭右开区间和累计时间计算边界，逐帧检查接缝 |
| 粒子满屏乱飞、轨迹交叉 | 随机匹配，或空间排序不正确 | 使用联合空间秩分别排序，再按索引线性映射 |
| 转场中段过曝发白 | 粒子颜色使用加法叠加 | 改为 Average Splat，按落入同一像素的粒子求平均 |
| 转场首尾闪一下 | 端点底片不一致，或首尾混合不正确 | 核对 \`A\`、\`B\` 与正片相邻帧，检查首尾各 10% 的平滑混合 |
| 暗色前景在转场中消失 | 前景阈值过高，或背景遮罩不合适 | 检查 \`max(RGB) > 6\`；非黑背景使用单独前景遮罩 |
| 粒子闪烁、抖动不自然 | 每帧重新生成随机相位或散射方向 | 初始化时固定随机参数并记录种子 |
| 某一幕偏暖、泛灰或有白划痕 | 单幕素材本身有问题 | 隔离该幕做通道重校、暗部细沙重塑或局部修复，合格后再补帧 |
| 主体已散开，光环仍停留 | 光环消散启动过晚，或遗漏辅助图层 | 让所有图层在同一帧开始消散，逐层检查片尾 |
| 片尾最后突然变黑 | 延展时间不足，或微粒尚未结束 | 核对最晚释放时间和生命周期，保留 +0.5 秒收尾并平滑衰减 |
| 纯黑后仍有声音，或声音提前结束 | 音频淡出点与画面纯黑点不一致 | 调整 \`afade\` 的起点和时长，使用 \`qsin\` 对齐纯黑点 |
| 平均帧率不是 60/1 | 拼接时时间基不同，或存在可变帧率 | 统一各段时间基，在 60fps 时间线上重新合成并使用恒定帧率输出 |
| 音画时长不一致 | 音频未补齐、被截断，或转场改变了总帧数 | 以最终视频帧数计算总时长，重新裁切或补静音 |
| 终版细沙出现块状压缩痕迹 | 多次有损压缩，或终版码率不足 | 从 CRF 12 母带重新压制，优先使用 CRF 20，并检查码率限制 |
| 在线播放开始慢 | 未启用 \`+faststart\` | 重新封装并加入 \`-movflags +faststart\`，再检查 MP4 数据块顺序 |

## 6. 交付清单

- [ ] 全片色板已锁定，单幕瑕疵已在补帧前修复。
- [ ] 已按节奏分段去重并完成双向光流补帧，所有动画层均在原生 60fps 时间线上渲染。
- [ ] 每个转场首尾与正片一致，中段无过曝、重影或黑闪。
- [ ] 字幕层级、字距和安全边距统一。
- [ ] 片尾所有视觉元素同步消散并归于纯黑，音频 \`qsin\` 淡出与纯黑点对齐。
- [ ] 三类校验拼图已全部检查，问题已修复并复查。
- [ ] \`ffprobe\` 验证通过，终版使用规定的压制参数并启用 \`+faststart\`。
