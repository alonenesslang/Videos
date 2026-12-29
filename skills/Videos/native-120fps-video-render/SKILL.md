---
name: "native-120fps-video-render"
description: "当需要把代码驱动的 Canvas / WebGL / HTML 动效视频（含鼠标交互、物理惯性与动态底片）渲染为真 120fps（1920×1080、零重复帧）成片，或将 60fps 工程升级出原生 120fps 版本时使用。"
---
# 原生 120fps 代码视频渲染（Native 120fps Video Render）

将代码驱动的 Canvas / WebGL / HTML 动效视频（含鼠标交互、弹簧物理、嵌入动态底片）渲染为**真 120fps**（1920×1080、`120/1` 帧率、零重复帧）成片的标准流程。适用于新建 120fps 项目，或将现有 60fps 工程无损扩展出原生 120fps 版本。

## 核心原则

1. **禁止假 120fps**：不要用 FFmpeg `-r 120` 简单复制 60fps 帧。鼠标轨迹、画卷物理、UI 动效和底片素材都必须在 `120fps` 时间轴上原生逐帧采样。
2. **固定物理子步进（240Hz）**：物理积分步长固定为 `DT = 1 / 240`，子步数设为 `SUB = 240 / FPS`（60fps 时每帧 4 步，120fps 时每帧 2 步）。这样 60fps 与 120fps 的弹簧惯性、拖拽位移、停稳时刻完全一致，不因帧率翻倍而漂移。
3. **时间驱动而非帧数驱动**：
   - 通过查询参数切换帧率：`const FPS = new URLSearchParams(location.search).get('fps') === '120' ? 120 : 60; const N = DURATION * FPS;`
   - 所有事件提前量、停留时长按秒换算（如 `Math.round(0.1 * FPS)`），禁止写死帧数（如 `6`）。
   - 胶片颗粒等固定节奏噪声按 60Hz 索引：`grains[Math.floor(f * 60 / FPS) % 8]`，避免 120fps 下闪烁加快一倍。

## 步骤一：动态底片双向光流补帧到 120fps

如果 Canvas 内嵌有 24fps / 30fps 生成视频或实拍镜头，需先离线补帧为 120fps 序列（目标帧数与 60fps 满足 `T_120 = 2 * T_60 - 1`）：

1. 用 FFmpeg 将原始底片拆成高质量源帧序列（必要时裁齐 1920×1080）。
2. 用 OpenCV 双向光流（`cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)`）按目标浮点位置 `s = o * (n - 1) / (T - 1)` 生成中间帧：
   - 缩放到 `480×270` 并轻度高斯模糊（3×3）后分别计算前向光流 `fa(A→B)` 与后向光流 `fb(B→A)`，再放大回 `1920×1080` 并按 `W / sw` 缩放矢量幅值。
   - 分别用 `cv2.remap(..., cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)` 对 `A`、`B` 做双向变形，再 `cv2.addWeighted(wa, 1 - t, wb, t, 0)` 融合。
   - 多进程分块并行（`multiprocessing.Pool`，每个进程开头设 `cv2.setNumThreads(1)` 防线程争抢），保存为 JPEG（quality 93）到 `frames_120/<clip>/%04d.jpg`。
3. 场景内按当前帧率切换目录与帧索引：
   - `const FRAME_DIR = FPS === 120 ? 'frames_120/' : 'frames_60/';`
   - `frameIdx = clamp(Math.round((t - clip.t0) * FPS), 0, clip.n - 1)`

## 步骤二：Playwright 多 Worker 确定性 120fps 渲染

1. 启动多个无头 Chromium Worker（建议 5 个，开启 `--allow-file-access-from-files`、`--use-angle=swiftshader`、`--enable-unsafe-swiftshader`），加载 `file://<project>/index.html?fps=120`，等待 `window.ready`。
2. 按 `CHUNK = 20` 帧把 `0 .. TOTAL - 1` 分片给各 Worker 并行执行：
   - 逐帧调用 `window.renderFrame(f)`，再用 CDP `Page.captureScreenshot({ format: 'jpeg', quality: 98 })` 截帧。
   - 按严格帧序写入同一个 FFmpeg `image2pipe` 标准输入。
3. FFmpeg 视频编码命令：
   ```bash
   ffmpeg -y -v error -f image2pipe -framerate 120 -c:v mjpeg -i - \
     -c:v libx264 -crf 16 -preset medium -pix_fmt yuv420p -r 120 -color_range tv \
     video_only_120fps.mp4
   ```
4. 混流 48kHz 双声道 AAC 音轨并开启 `faststart`：
   ```bash
   ffmpeg -y -v error -i video_only_120fps.mp4 -i audio.wav \
     -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 \
     -shortest -movflags +faststart final-120fps.mp4
   ```

## 步骤三：120fps 强制验收（QA）

交付前必须通过以下全部检查：

1. **封装与流规格（`ffprobe`）**：
   - `width=1920`、`height=1080`
   - `r_frame_rate=120/1` 且 `avg_frame_rate=120/1`
   - `nb_frames == duration * 120`（如 30.00s 为 `3600` 帧）
   - 音频为 `aac`、`48000Hz`
   - MP4 原子顺序中 `moov` 在 `mdat` 之前（`faststart: True`）
2. **真 120fps 逐帧差异校验（防复制帧）**：
   - 在主体运动段连续抽取 2 秒（240 帧），计算全部相邻帧以及每对奇偶帧（`f[2k]` 与 `f[2k+1]`）的平均像素绝对差。
   - 要求：`identical_pairs == 0`（阈值 `< 0.05`），奇偶帧对 `near0 == 0 / 120`，证明每一帧都是独立步进而非 60fps 翻倍。
3. **冻结帧与片尾检查**：
   - 运行 `ffmpeg -v info -i final-120fps.mp4 -vf "freezedetect=n=0.001:d=0.05" -an -f null -`，确认主体运动段无冻结，仅片尾黑场处触发。
   - 检查片尾最后数帧灰度均值与最大值，确认干净收进纯黑。
4. **视觉拼图抽检**：
   - 导出连续 6 帧 120fps 局部特写拼图（核对鼠标/运动 1/120s 微小位移连贯）、关键交互特写拼图、全片时间轴拼图并逐张目视检查。
