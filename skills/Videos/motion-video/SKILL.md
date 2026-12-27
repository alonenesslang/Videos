---
name: motion-video
description: "Videos 技能里短动效视频部分的详细用法：用 HyperFrames 制作短动效、讲解、宣传短片、竖屏短片、标题卡和动态文字，并在制作完成后把最终视频原件作为附件发到这个聊天框。"
---

# 短动效视频

这是 Videos 这一个技能里的一部分，不是单独的技能。它说明怎样用 HyperFrames 从零制作短的动效视频：短动效图形、短讲解、宣传短片、竖屏短片、标题卡和动态文字。制作完成后，把最终视频原件作为附件发到这个聊天框。

Videos 主说明里的“从零制作：短动效视频”是这部分的概要。这里写完整的用法：什么时候用、做出什么、默认规格、声音、项目位置、每一步的命令和检查方法，以及一个可以照着改的画面示例。

所有操作都在 `/workspace/<项目名>/` 里本地完成。不使用云端渲染，不需要登录，遥测默认关闭。

## 什么时候用

- 要做短的动效图形、短讲解、宣传短片、竖屏短片、标题卡、片头片尾或动态文字。
- 画面以文字、图形、色块、图标、简单图表和动效为主。
- 用户要求做完后直接把视频发到这个聊天框。
- 时长一般在 15 到 45 秒。

不适合的情况：

- 用户点名 React / Remotion，或已有 Remotion 项目：用 Videos 里 React / Remotion 的做法。
- 主要工作是剪已有的拍摄或录屏素材：用 Videos 里剪辑已有素材的做法。
- 按说话内容剪口播或访谈：用 Videos 里按对话剪辑的做法。
- 更长、叙事更复杂的从零制作片子：先按 Videos 主说明里“从零制作：HTML 视频”确定故事和规格，再参考这里的检查、渲染和交付步骤。

## 会做出什么

| 产物 | 位置 | 用途 |
|---|---|---|
| 项目文件 | `/workspace/<项目名>/`，核心是 `index.html` | 可以继续修改、重新检查和重新渲染 |
| 审片截图 | 项目里的 `snapshots/` | 正式渲染前检查样式、对齐和文字 |
| 草稿预览 | `draft.mp4` | 快速查看节奏和动效，不是成片 |
| 最终成片 | `final.mp4` | 交付给用户的原件，默认 H.264 编码的 MP4 |
| 压缩副本 | `chat_final.mp4` | 只有最终原件无法作为附件发送时才生成 |

## 命令怎么运行

下文的 `hyperframes <命令>` 都表示用 Videos 自带的启动器运行：

```bash
node "<VIDEOS_DIR>/hyperframes/scripts/grok-cli.mjs" <命令>
```

`<VIDEOS_DIR>` 是 `skills/Videos/` 目录，也就是 Videos 主说明 `SKILL.md` 所在的目录。启动器会关闭遥测，也不会自动安装其他技能。项目里的 `package.json` 可能写着 `npx` 命令，这里统一改用上面的启动器，避免另外下载或安装技能。

查看某个命令支持哪些参数：

```bash
node "<VIDEOS_DIR>/hyperframes/scripts/grok-cli.mjs" <命令> --help
```

## 默认规格

| 项目 | 横屏 | 竖屏 | 方形 |
|---|---|---|---|
| 初始化参数 | `--resolution landscape` | `--resolution portrait` | `--resolution square` |
| 分辨率 | 1920×1080 | 1080×1920 | 1080×1080 |
| 时长 | 15 到 45 秒 | 15 到 30 秒 | 15 到 30 秒 |
| 帧率 | 30 fps | 30 fps | 30 fps |
| 安全边距 | 四周 80 px | 上下 120 px，左右 60 px | 四周 60 px |
| 字号 | 标题不小于 48 px，正文不小于 28 px | 标题不小于 56 px，正文不小于 32 px | 标题不小于 44 px，正文不小于 26 px |

- 用户指定了时长、画幅、分辨率、帧率或风格时，以用户要求为准。
- 用户没有指定画幅时，按用途选择：普通横屏内容用横屏；抖音、TikTok、Reels 这类竖屏短片用竖屏；方形平台用方形。
- 安全边距是文字和重要图形离画面边缘的最小距离。竖屏上下各留 120 px，用来避开平台界面在顶部和底部的遮挡；右侧的按钮区也尽量不要放关键文字。
- 字号是最小值。竖屏在手机上观看，文字可以比最小值更大。
- 画幅在初始化时用 `--resolution` 选定。时长写在根元素的 `data-duration` 上，帧率写在 `data-fps` 上，尺寸写在 `data-width` 和 `data-height` 上。

## 声音

- 可以不加声音。不加声音时，交付说明里写明成片没有音轨。
- 需要声音时，使用可以自由使用的合成音频或音效。不使用没有授权的商业音乐。
- 音频文件放在项目目录里，用 `<audio>` 元素加入画面，写明 `data-start` 和 `data-duration`，需要时用 `data-volume` 调整音量，用 `data-fade-in`、`data-fade-out` 做淡入淡出。从音频中间开始时，用 `data-media-start` 写明起点。
- 渲染后用 `ffprobe` 确认是否有音轨。有音轨时测量响度，确认没有爆音，音乐不压过需要听清的内容。

## 项目位置

- 项目建在 `/workspace/<项目名>/`，例如 `/workspace/promo-video/`。
- 建立前先看 `/workspace/` 下有没有同名目录。已有内容时先查看，包括隐藏文件，不覆盖。
- 用户给的图片、音频、字体等素材，复制进项目后再使用，原件保持不变。
- 截图、草稿、最终成片和日志都写在项目目录里，不写进技能目录。

## 制作流程

```
确认需求 ──> 初始化项目 ──> 阅读说明并编写 index.html ──> check 检查 ──> 截图检查 ──> 草稿渲染 ──> 最终渲染 ──> 检查大小 ──> 把成片原件作为附件发到这个聊天框
```

### 1. 确认需求并建立项目

先确认：

- 视频用途和目标平台。
- 时长。
- 画幅：横屏、竖屏或方形。
- 要不要声音，用什么声音。
- 风格、配色、字体，或参考视频。
- 画面上必须出现的文字。

能从用户的话或已有素材里判断的，不必再问。

然后按画幅初始化空白项目。下面以横屏为例：

```bash
mkdir -p /workspace && cd /workspace
hyperframes init promo-video --non-interactive --skip-skills --example blank --resolution landscape
cd promo-video
```

参数说明：

- `promo-video` 是项目名，也是新建的目录名。
- `--non-interactive`：不弹出交互提问，适合直接执行。
- `--skip-skills`：不安装其他技能。
- `--example blank`：从空白画面开始。
- `--resolution`：`landscape` 是 1920×1080，`portrait` 是 1080×1920，`square` 是 1080×1080。

初始化后目录里通常有 `index.html`、`hyperframes.json`、`meta.json` 和 `package.json`。空白模板的 `index.html` 已经有一个根元素，带 `data-composition-id="main"`、`data-start`、`data-duration`、`data-width` 和 `data-height`，并创建了一条暂停的 GSAP 时间线，登记在 `window.__timelines["main"]`。在这个基础上改写，比从零写更容易通过检查。

### 2. 写画面前先看 HyperFrames 说明

写 `index.html` 之前，先看内置说明，确认语法和规则：

```bash
hyperframes docs data-attributes
hyperframes docs compositions
hyperframes docs gsap
hyperframes docs rendering
```

每个主题讲什么：

- `data-attributes`：时间属性。`data-start` 是开始时间，单位秒；`data-duration` 是持续秒数；`data-track-index` 只影响编辑界面里的轨道显示，不影响渲染顺序。还有媒体属性，例如 `data-media-start`、`data-volume`、`data-fade-in` 和 `data-fade-out`。合成属性包括必需的 `data-composition-id`，以及 `data-width`、`data-height`。
- `compositions`：合成的结构。每个合成都需要一个带 `data-composition-id` 的根元素。较长的片子可以把场景拆成单独的文件，再用 `data-composition-src` 挂进根合成。
- `gsap`：动画写法。时间线用 `{ paused: true }` 创建，登记到 `window.__timelines`，键名是合成编号。动画的第三个参数可以写绝对时间。
- `rendering`：怎样把合成渲染成 MP4。

列出全部可看的主题：

```bash
hyperframes docs
```

字幕、叠加层、动效和声音的更多说明，在 `hyperframes/references/` 目录下。

### 3. 编写 index.html 和场景时间

用 HTML、CSS 和 GSAP 动画编写 `index.html`。

根元素写明合成编号、时长、帧率和尺寸：

```html
<div id="root" data-composition-id="main" data-start="0" data-duration="15" data-fps="30" data-width="1920" data-height="1080">
```

- `data-composition-id` 是合成编号，必须有，并且和时间线登记时用的键名一致。
- `data-duration` 是整条视频的长度，单位秒。
- `data-fps` 是帧率，默认 30。
- `data-width` 和 `data-height` 是画面尺寸，必须和选定的画幅一致。

用 `data-start` 和 `data-duration` 安排场景顺序：

```html
<section id="scene-1" class="scene clip" data-start="0" data-duration="5">...</section>
<section id="scene-2" class="scene clip" data-start="5" data-duration="5">...</section>
<section id="scene-3" class="scene clip" data-start="10" data-duration="5">...</section>
```

- 每个场景给一个稳定的 `id`，例如 `scene-1`，方便动画选择和修改。
- 带时间的元素加上 `class="clip"`。
- 相邻场景首尾相接。需要交叉淡化时，可以让前一个场景的淡出和后一个场景的淡入在时间上衔接，但不要让两个场景的文字同时叠在一起。
- 最后一个场景的结束时间不要超过根元素的 `data-duration`。
- 每个场景停留的时间要够读完上面的文字。文字多就延长这个场景，或者拆成两个场景。

画面安排：

- 开头点题，中间展开要点，结尾收束或给出结论。
- 文字和重要图形放在安全边距以内。场景容器可以用 `padding` 留出边距，例如横屏 `padding: 80px`。
- 字号不低于默认规格。标题和正文的颜色与背景要有足够对比。
- 第一帧最好已经有标题或主要画面，不要从全空的背景开始，因为第一帧常被当作封面。
- 一个画面长时间完全不动时，可以加一点缓慢的变化，例如线条展开或文字轻微移动。确实需要静止时，保持静止也可以。

动画保持可重复：

- 动画只用和合成进度绑定的 GSAP 时间线。时间线用 `gsap.timeline({ paused: true })` 创建，由渲染过程按时间逐帧定位，不让它自己播放。
- 创建后登记时间线：

```js
const tl = gsap.timeline({ paused: true });
tl.to("#scene-1", { opacity: 1, duration: 0.8, ease: "power2.out" }, 0)
  .to("#scene-1", { opacity: 0, duration: 0.8, ease: "power2.in" }, 4.2);
window.__timelines = window.__timelines || {};
window.__timelines["main"] = tl;
```

- 不使用 `Math.random()`、没有固定种子的噪声，或没有结束条件的 `setInterval`。需要看似随机的效果时，把数值事先写死。
- 字体和素材放在项目里，或随项目一起打包。
- GSAP 可以装在项目里并本地引用：

```bash
npm install gsap@3
```

```html
<script src="node_modules/gsap/dist/gsap.min.js"></script>
```

- 如果模板引用了网络上的 GSAP 或字体，渲染前确认能加载。加载失败时改成本地文件。
- 中文内容把 `<html>` 的 `lang` 写成 `zh-CN`，字体选用能显示中文的字体，例如 `"Noto Sans CJK SC"`。

### 4. 用 hyperframes check 检查合成结构

`hyperframes check` 会检查时间线、场景边界和缺失素材，也会检查布局、动效、文字对比和音频：

```bash
hyperframes check
```

- 有错误时，例如属性写法不对、片段重叠、选择器找不到元素、根元素缺少 `data-composition-id`、缺少 `data-width` 或 `data-height`、时间线没有登记到 `window.__timelines`，修改 `index.html`，然后重新运行 `hyperframes check`。
- 时间线没有登记时，动画在预览和渲染中都不会播放。
- 警告逐条阅读。影响画面的警告要处理，例如第一帧是空的、文字对比不足、文字超出安全区。
- 一直检查到没有错误，再进入截图检查。

### 5. 用截图检查画面

正式渲染前，导出关键时间点的画面，检查样式、对齐、安全边距和文字是否清楚：

```bash
hyperframes snapshot --at 0,3,7,11,14 -o snapshots/
```

- `--at` 后面是逗号分隔的秒数。按片子挑选时间点：开头、每个场景的中间、场景切换前后、结尾。时间点要小于视频时长。
- `-o snapshots/` 指定截图保存目录。
- 命令输出会列出每张截图的路径，并生成一张拼图 `contact-sheet.jpg`，方便一次看完全部截图。
- 逐张打开截图查看：文字有没有被截断或出现方框，元素有没有重叠，是否越出安全边距，场景切换处有没有空白帧，颜色和字体是否符合要求。
- 需要用户确认画面布局时，把一张审片截图作为附件发到这个聊天框。
- 发现问题就修改 `index.html`，再运行 `hyperframes check` 和截图，直到画面正确。

### 6. 先出草稿，再渲染最终成片

先渲染草稿，用来快速查看节奏和动效：

```bash
hyperframes render -o draft.mp4 --quality draft --workers 1
```

看草稿时检查：场景顺序是否正确，动画是否按预期出现和消失，文字停留时间是否够读，有没有闪烁或空白。需要修改就回到 `index.html`，改完重新检查。

草稿确认后，渲染最终成片。最终渲染放到后台运行，并把日志写入文件，这样较长的渲染不会占住操作：

```bash
bash -c 'set -m; HYPERFRAMES_RENDER_DETACHED=1 node "<VIDEOS_DIR>/hyperframes/scripts/grok-cli.mjs" render -o final.mp4 --quality looks --workers 1 < /dev/null > render.log 2>&1 &'
```

查看进度：

```bash
tail -n 10 render.log
```

- `--quality looks` 是最终成片使用的画质。
- `--workers 1` 使用一个渲染进程，减少内存占用。
- 等到日志显示渲染完成、已经生成输出文件，并确认 `final.mp4` 存在，再继续。日志里有错误时，先解决错误再重新渲染。
- 渲染后实测输出：

```bash
ffprobe -v error -show_format -show_streams final.mp4
```

确认时长、分辨率、帧率和是否有音轨符合要求。再从 `final.mp4` 导出开头、中间、结尾和场景切换处的画面看一遍。

### 7. 检查文件大小

查看最终成片的大小：

```bash
ls -lh final.mp4
```

- 大小检查只用来了解文件情况，不代表要压缩。交付的是最终成片原件。
- 聊天附件上限约为 25 MB。无论 `final.mp4` 是否超过 24 MB，都先把原件作为附件发送。
- 只有原件确实无法作为附件发送时，才另做一份压缩副本：

```bash
"<VIDEOS_DIR>/motion-video/vm/encode_for_chat.sh" final.mp4 chat_final.mp4
```

- 脚本读取第一个参数，把结果写到第二个参数。第二个参数写成另一个文件名，例如 `chat_final.mp4`。省略第二个参数时，脚本默认写到 `final_chat.mp4`，同样不会覆盖原件。不要把 `final.mp4` 作为输出，任何情况下都不覆盖原件。
- 脚本用 H.264 限制码率编码，音频用 AAC，并写入 `+faststart` 信息，方便打开后立即播放。它会按时长估算码率，目标约为 23 MB；如果结果仍然超过 24 MB，会再缩小尺寸重新编码这份副本。
- 压缩后确认 `final.mp4` 仍然存在且没有变化，并查看 `chat_final.mp4` 的大小和画面。

### 8. 把成片原件发到这个聊天框

把最终视频原件 `final.mp4` 作为附件发到这个聊天框。

- 不要用 `draft.mp4`、审片截图或压缩副本代替原件。
- 只有原件无法作为附件发送时，才发送压缩副本 `chat_final.mp4`，并明确说明这是压缩副本，原件 `final.mp4` 仍保留在项目目录里。
- 需要时一并附上项目文件，方便继续修改。

发送时说明：

- 视频主题。
- 时长、画幅、分辨率和帧率。
- 文件格式，以及发出的是原件还是压缩副本。
- 有没有声音。
- 主要场景分别讲了什么。
- 还需要用户决定的地方。

这部分只负责把成片发到这个聊天框。用户没有明确要求发布到某个平台时，不上传、不发布。

## 画面示例

下面是一个 12 秒、1920×1080、30 fps 的两场景横屏示例。第一个场景从 0 秒开始，持续 6 秒；第二个场景从 6 秒开始，持续 6 秒。第一帧已经显示标题，场景之间用淡出和淡入衔接。

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <title>宣传短片</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #0f172a; color: #f8fafc; font-family: "Noto Sans CJK SC", sans-serif; overflow: hidden; }
    #root { width: 1920px; height: 1080px; position: relative; }
    .scene { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 80px; }
    #scene-2 { opacity: 0; }
    .headline { font-size: 64px; font-weight: 800; color: #38bdf8; margin-bottom: 24px; text-align: center; }
    .subline { font-size: 32px; color: #94a3b8; text-align: center; max-width: 1200px; }
    .rule { width: 160px; height: 6px; margin-top: 40px; background: #38bdf8; transform-origin: left center; }
  </style>
</head>
<body>
  <div id="root" data-composition-id="main" data-start="0" data-duration="12" data-fps="30" data-width="1920" data-height="1080">
    <section id="scene-1" class="scene clip" data-start="0" data-duration="6">
      <h1 class="headline">把想法做成短片</h1>
      <p class="subline">用文字、图形和动效，讲清一件事。</p>
      <div class="rule"></div>
    </section>
    <section id="scene-2" class="scene clip" data-start="6" data-duration="6">
      <h1 class="headline">清楚。稳定。可重复。</h1>
      <p class="subline">同一时间点，每次渲染都得到同一画面。</p>
      <div class="rule"></div>
    </section>
  </div>
  <script src="node_modules/gsap/dist/gsap.min.js"></script>
  <script>
    const tl = gsap.timeline({ paused: true });
    tl.fromTo("#scene-1 .rule", { scaleX: 0 }, { scaleX: 1, duration: 2.4, ease: "power1.inOut" }, 0.3)
      .fromTo("#scene-1 .subline", { y: 16 }, { y: 0, duration: 1.2, ease: "power2.out" }, 1.2)
      .to("#scene-1", { opacity: 0, duration: 0.8, ease: "power2.in" }, 5.2)
      .to("#scene-2", { opacity: 1, duration: 0.8, ease: "power2.out" }, 6)
      .fromTo("#scene-2 .rule", { scaleX: 0 }, { scaleX: 1, duration: 2.4, ease: "power1.inOut" }, 6.4)
      .fromTo("#scene-2 .headline", { y: 20 }, { y: 0, duration: 1.2, ease: "power2.out" }, 6.2)
      .to("#scene-2", { opacity: 0, duration: 0.8, ease: "power2.in" }, 11.2);
    window.__timelines = window.__timelines || {};
    window.__timelines["main"] = tl;
  </script>
</body>
</html>
```

这个示例里各部分的作用：

- `<html lang="zh-CN">`：标明中文内容。字体 `"Noto Sans CJK SC"` 用来显示中文。
- `body` 和 `#root`：深色背景，画面尺寸 1920×1080。
- `#root`：根合成。`data-composition-id="main"` 是合成编号，`data-duration="12"` 表示全片 12 秒，`data-fps="30"` 表示 30 fps，`data-width` 和 `data-height` 写明尺寸。
- `#scene-1` 和 `#scene-2`：两个场景。都带 `class="scene clip"`，用 `data-start` 和 `data-duration` 安排时间。`.scene` 用绝对定位铺满画面，并用 `padding: 80px` 留出横屏的安全边距。
- `.headline` 是 64 px 的标题，`.subline` 是 32 px 的说明文字，都高于横屏的最小字号。`.rule` 是标题下方的一条短线，用来做缓慢展开的动效。
- `#scene-2 { opacity: 0; }`：第二个场景开始时是透明的，等时间线把它淡入。第一个场景开始时就是可见的，所以第一帧有标题。
- GSAP 从项目里的 `node_modules/gsap/dist/gsap.min.js` 加载。
- 时间线用 `{ paused: true }` 创建。每个动画的最后一个参数是绝对时间：第一个场景的短线从 0.3 秒开始展开，说明文字从 1.2 秒开始轻微上移；第一个场景在 5.2 秒开始淡出；第二个场景在 6 秒开始淡入，标题和短线随后出现；第二个场景在 11.2 秒开始淡出。
- `window.__timelines["main"] = tl`：把时间线登记到合成编号 `main` 下。没有这一步，检查会报错，动画也不会播放。

改成自己的片子时：

- 替换两个场景里的文字。
- 按内容增减场景，并同步修改每个场景的 `data-start`、`data-duration`、根元素的 `data-duration` 和动画的时间。
- 改成竖屏时，把尺寸改为 1080×1920，安全边距改为上下 120 px、左右 60 px，标题不小于 56 px，正文不小于 32 px。
- 改完后依次运行 `hyperframes check`、截图、草稿渲染和最终渲染，最后把 `final.mp4` 原件作为附件发到这个聊天框。

## 检查清单

- [ ] 已确认用途、时长、画幅、声音和风格；用户指定的要求已照做。
- [ ] 项目在 `/workspace/<项目名>/` 下，已有内容没有被覆盖。
- [ ] 写画面前已看过时间属性、合成、动画和渲染的说明。
- [ ] 根元素有 `data-composition-id`、`data-duration`、`data-width` 和 `data-height`；场景时间首尾相接，没有超过全片时长。
- [ ] 时间线是暂停的，并已登记到 `window.__timelines`；没有随机数、未固定的噪声或没有结束条件的定时器。
- [ ] 文字在安全边距以内，字号不低于默认规格，中文没有显示成方框。
- [ ] `hyperframes check` 没有错误。
- [ ] 已查看关键时间点的截图，样式、对齐和文字清楚。
- [ ] 已看过草稿，再渲染了 `final.mp4`，并用 `ffprobe` 实测了时长、分辨率、帧率和音轨。
- [ ] 已把 `final.mp4` 原件作为附件发到这个聊天框。如果发出的是压缩副本，已说明这是压缩副本，原件仍保留。
- [ ] 没有在用户未要求时发布或上传。
