---
name: Videos
description: >-
  制作、剪辑、修改或渲染视频时使用。Videos 是一个视频技能，覆盖从零制作视频、短动效视频、剪辑已有素材、按对话剪辑有语音的素材、提取片段和音频等素材、按平台输出成片，以及把制作完成的视频原件作为附件发到这个聊天框。适用于发布片、讲解片、竖屏短片、字幕、叠加层、口播和访谈精剪，以及精致的电影感产品宣传片、真 60fps 粒子流体与细沙动效宣传片、原生 120fps 代码视频渲染、动态排版、手绘动画、参考视频拆解和前期分镜策划，并包含 21 种视觉动效风格模块，如逐帧手绘、等轴 2.5D、赛博朋克 HUD、像素风、水墨国风、蓝图工程图和黑白素描虹彩染色。
---
# Videos

Videos 是一个视频技能。它用来制作视频、剪辑视频、从素材里提取需要的部分，按要求的格式输出成片，并在制作完成后把视频原件作为附件发到这个聊天框。

这个技能同时覆盖这些工作：

- 用 HTML、CSS 和动画时间线从零制作视频。
- 制作短动效、讲解、宣传短片、竖屏短片和动态文字视频，并在完成后把成片发到这个聊天框。
- 用 React / Remotion 从零制作视频，或继续改已有的 Remotion 项目。
- 用 FFmpeg 和 Remotion 剪辑、整理和包装已经拍到或录到的素材。
- 按对话剪辑口播、访谈、教程等有语音的素材：先转写，再按说话内容取舍。
- 制作特别精致的视频：电影感产品宣传片、真实软件组件演示、动态图形、动态排版、手绘水彩动画，以及参考视频拆解、复刻和前期分镜策划。
- 制作、精修或重制真 60fps 的 3D 粒子流体与细沙动效宣传片。
- 将代码驱动的 Canvas / WebGL / HTML 动效视频渲染为原生 120fps 成片，或把现有 60fps 工程升级为原生 120fps 版本。
- 按 21 种视觉动效风格制作视频，从逐帧手绘、等轴 2.5D、扁平矢量无限推镜，到赛博朋克 HUD、像素风、水墨国风、黏土定格、蓝图工程图和黑白素描虹彩染色等。

这些工作属于同一个技能。下面按视频制作、素材提取、输出格式，以及完整的使用过程来说明。

配套文件放在本文件旁边：

| 目录 | 在这个技能里负责什么 |
|---|---|
| `hyperframes/` | HTML 视频的写法、参考文件、画面预设和命令启动器 |
| `remotion-best-practices/` | React / Remotion 的新建项目、标记、字幕、地图、渲染等说明 |
| `video-editing/` | 已有素材的剪辑、拼接、改画幅，以及 Fusion 预设 |
| `video-use/` | 转写、按词剪辑、调色、字幕和渲染脚本 |
| `motion-video/` | 短动效视频的制作步骤，以及制作完成后把成片原件发到这个聊天框的做法 |
| `video-shotcraft/` | 电影感产品宣传片的镜头配方、真实页面采集、节拍和声音设计 |
| `claude-remotion-skill/` | 精致 Remotion 动态图形的设计规则、动效组件和示例 |
| `gpt-code-video-skills/` | 参考视频拆解、复刻和纯代码动画 |
| `guizang-product-video/` | 使用真实软件组件的产品宣传片和版本更新片 |
| `kinetic-reel/` | 动态排版与 WebGL 短片 |
| `painted-animation/` | 手绘水彩与墨线动画 |
| `muse-video-skill/` | 剧本、分镜、美术方向和前期策划交接包 |
| `particle-fluid-60fps-video/` | 真 60fps 粒子流体与细沙动效宣传片的补帧、转场、调色、消散和验收 |
| `native-120fps-video-render/` | 原生 120fps 代码视频渲染：240Hz 固定物理子步进、OpenCV 双向 DIS 光流补帧、Playwright + CDP 多 Worker 确定性渲染与帧差异验收 |
| `fx-frame-by-frame/` | 视觉动效风格：逐帧手绘 / FRAME BY FRAME |
| `fx-isometric-25d/` | 视觉动效风格：等轴 2.5D / ISOMETRIC |
| `fx-flat-vector-zoom/` | 视觉动效风格：扁平矢量无限推镜 / FLAT VECTOR |
| `fx-line-art-terrain/` | 视觉动效风格：线条动画山脊 / LINE ART |
| `fx-3d-studio-render/` | 视觉动效风格：3D 渲染 / 3D RENDER |
| `fx-particle-shape-morph/` | 视觉动效风格：形变动画 / SHAPE MORPH |
| `fx-sticker-explainer/` | 视觉动效风格：贴纸风科普 / STICKER EXPLAINER |
| `fx-cyberpunk-hud/` | 视觉动效风格：赛博朋克 HUD / CYBERPUNK HUD |
| `fx-collage-cutout/` | 视觉动效风格：拼贴剪贴 / COLLAGE CUT-OUT |
| `fx-aurora-liquid-glass/` | 视觉动效风格：弥散渐变玻璃拟态 / AURORA · LIQUID GLASS |
| `fx-bauhaus-anamorphic/` | 视觉动效风格：几何构成包豪斯 / BAUHAUS · ANAMORPHIC |
| `fx-synthwave-vhs/` | 视觉动效风格：复古 Synthwave / SYNTHWAVE · VHS |
| `fx-pixel-art/` | 视觉动效风格：像素风 / PIXEL ART |
| `fx-liquid-motion/` | 视觉动效风格：液态流动 / LIQUID MOTION |
| `fx-variety-captions/` | 视觉动效风格：综艺花字 / VARIETY CAPTIONS |
| `fx-page-camera/` | 视觉动效风格：真实页面 2.5D 推镜 / PAGE CAMERA |
| `fx-editorial-data/` | 视觉动效风格：数据新闻 编辑风 / EDITORIAL DATA |
| `fx-ink-wash/` | 视觉动效风格：水墨国风 / INK WASH |
| `fx-claymation/` | 视觉动效风格：黏土定格 / CLAYMATION |
| `fx-blueprint-reveal/` | 视觉动效风格：蓝图工程图 / BLUEPRINT |
| `fx-sketch-color-splash/` | 视觉动效风格：黑白素描虹彩染色一镜到底 / SKETCH COLOR SPLASH |

读这些文件时，从 `skills/Videos/` 出发。文件里如果写了 `/home/box/agent-data/workflows/<名称>/`，在这里改用 `skills/Videos/<名称>/`。不要为了改路径去改配套文件。

## 什么时候用

- 要做一条新视频：发布片、宣传片、讲解片、教程、音乐视频、数据图表动画、片头片尾、标题卡、字幕、叠加层、竖屏短片。
- 要剪已有素材：裁剪、拼接、把长录屏整理成短片、做 vlog 或演示视频、加字幕、配乐、配音、叠加文字、改画幅。
- 要按对话剪辑有语音的素材：访谈、口播、教程讲解、旅行或活动记录，需要按说话内容取舍、去掉口误和停顿、调色或加字幕。
- 要从素材里提取片段、音频、画面、字幕时间或网页上的画面。
- 要把成片输出成某个平台的格式，例如抖音竖屏、横屏或方形。
- 点名了 HyperFrames、Remotion、FFmpeg 或 video-use，或者给了一个已有的 HTML / Remotion 视频项目要继续改。
- 要做特别精致、细节完善的视频：电影感产品宣传片、真实软件演示、动态排版、手绘动画，或需要先拆解参考视频、策划剧本和分镜。
- 要制作、精修或重制真 60fps 粒子流体或细沙动效宣传片。
- 要把代码驱动的 Canvas / WebGL / HTML 动效视频渲染为原生 120fps 成片，或升级现有 60fps 工程。
- 要按某种视觉动效风格制作视频，例如逐帧手绘、等轴 2.5D、线条山脊、形变粒子、贴纸科普、拼贴剪贴、液态玻璃、包豪斯、Synthwave、像素风、综艺花字、数据新闻、水墨国风、黏土定格、蓝图工程图或黑白素描虹彩染色。

只是要一张静态图片、一份幻灯片，或者只是问视频概念、不需要产出文件时，不要用这个技能。

## 视频制作

### 先确定做成什么样

开始制作前确认：

- 是从零制作画面，还是剪已有素材。
- 素材在哪里，有哪些文件。
- 用途和目标平台。
- 时长、画幅、语言。
- 要不要字幕、配音、音乐。
- 风格或参考视频。
- 交付格式。

能从素材或已有说明里判断的，不必再问。用户给了明确要求时，以用户要求为准，包括画幅、时长、语言和视觉风格。

### 从零制作：HTML 视频

适合以图形和动效为主、从零做出来的片子：发布片、宣传片、功能介绍、讲解片、教程、音乐视频、图表和数据动画、地图、3D、角色或吉祥物短片、动态文字、竖屏社交短片，以及字幕、标题卡和叠加层。

制作方式：

1. 在 `/workspace/<项目名>/` 建立项目。用 `hyperframes/` 里的启动器初始化，命令形式是 `node "<VIDEOS_DIR>/hyperframes/scripts/grok-cli.mjs" init <目录> --skip-skills`。`<VIDEOS_DIR>` 是本文件所在目录。
2. 开始设计前检查环境。
3. 项目以 `index.html` 作为根合成。根合成声明视频的变量，并从 `compositions/` 挂载各个场景。媒体和字体放在 `assets/`。
4. 每个带时间的元素写明开始时间和持续时间。视频长度由根合成的持续时间决定。
5. 画面按时间线逐帧渲染，同一份文件每次渲染的结果相同。
6. 较长、有叙事的片子，先确定故事和规格，再写画面。发布片、讲解片、音乐视频、数据动画、竖屏、3D、角色短片，分别参考 `hyperframes/references/types/` 下对应的说明。
7. 字幕参考 `hyperframes/references/captions.md`。叠在口播画面上的卡片参考 `hyperframes/references/overlays.md`。动效参考 `hyperframes/references/motion.md`。声音参考 `hyperframes/references/sound.md`。
8. 新视频默认 1920×1080、30 fps，除非用户或目标平台要求别的格式。竖屏社交视频，包括抖音，是 1080×1920。
9. 交付前渲染审片截图并查看。用户要成片时再渲染最终视频。

HTML 视频里加入已有画面或声音时：

- 有声音的视频保留自己的声音。没有声音的素材标成静音。
- 音乐、配音和替换的声音用单独的音频。
- 素材路径写成 `assets/...`，不要以 `/` 开头。
- 从素材中间开始播放时，写明在源素材里的起点。

### 从零制作：短动效视频

这部分用来从零制作短的动效视频，并在制作完成后，把最终视频原件作为附件发到这个聊天框。它和“从零制作：HTML 视频”用的是同一套 HTML 视频工具，区别是它面向十几秒到几十秒的短片，规格更固定，步骤从建立项目一直写到交付原件。

下面命令里的 `hyperframes <命令>`，都表示用本技能自带的启动器运行：

```bash
node "<VIDEOS_DIR>/hyperframes/scripts/grok-cli.mjs" <命令>
```

`<VIDEOS_DIR>` 是本文件所在目录，也就是 `skills/Videos/`。启动器默认关闭遥测，也不会自动安装其他技能。

#### 什么时候用这部分

- 要做短的动效图形、短讲解、宣传短片、竖屏短片、标题卡、片头片尾或动态文字。
- 画面以文字、图形、色块、图标、简单图表和动效为主，不依赖大量实拍素材。
- 用户要求做完后直接把视频发到这个聊天框。
- 时长一般在 15 到 45 秒。更长、叙事更复杂的片子，按“从零制作：HTML 视频”先确定故事和规格。
- 用户点名用 React / Remotion 时，改用 React / Remotion 的做法。主要工作是剪已有素材时，用剪辑的做法。

#### 会做出什么

- 一个放在 `/workspace/<项目名>/` 下的 HyperFrames 项目，核心文件是 `index.html`，可以继续修改后重新渲染。
- 审片截图，放在项目的 `snapshots/` 目录，用来在正式渲染前检查画面。
- 草稿预览 `draft.mp4`，画质较低，用来快速看节奏和动效。
- 最终成片 `final.mp4`，默认是 H.264 编码的 MP4。
- 只有最终原件无法作为附件发送时，才另外生成一份压缩副本 `chat_final.mp4`。

交付给用户的是 `final.mp4` 原件。草稿和截图是制作过程中的检查材料，不是成片。

#### 默认规格

| 项目 | 横屏 | 竖屏 | 方形 |
|---|---|---|---|
| 初始化参数 | `--resolution landscape` | `--resolution portrait` | `--resolution square` |
| 分辨率 | 1920×1080 | 1080×1920 | 1080×1080 |
| 时长 | 15 到 45 秒 | 15 到 30 秒 | 15 到 30 秒 |
| 帧率 | 30 fps | 30 fps | 30 fps |
| 安全边距 | 四周 80 px | 上下 120 px，左右 60 px | 四周 60 px |
| 字号 | 标题不小于 48 px，正文不小于 28 px | 标题不小于 56 px，正文不小于 32 px | 标题不小于 44 px，正文不小于 26 px |

怎么用这张表：

- 用户指定了时长、画幅、分辨率、帧率或风格时，以用户要求为准。用户没指定时，按用途选画幅：普通横屏用横屏，抖音、Reels 这类竖屏短片用竖屏，方形平台用方形。
- 安全边距是文字和重要图形离画面边缘的最小距离。竖屏的上下边距更大，是为了避开平台界面在顶部和底部遮挡的区域。
- 字号是最小值。手机上观看的竖屏短片，文字宁可更大。
- 时长写在根元素的 `data-duration` 上，帧率写在 `data-fps` 上。各场景的 `data-start` 加 `data-duration` 不要超过根元素的时长。

#### 声音

- 默认可以不加声音。不加声音时，交付说明里写明成片没有音轨。
- 需要声音时，使用可以自由使用的合成音频或音效，不使用没有授权的商业音乐。
- 音频文件放在项目里，用 `<audio>` 元素加入，并写明 `data-start`、`data-duration`，需要时用 `data-volume` 控制音量。
- 渲染后用 `ffprobe` 确认是否有音轨，有音轨时再测响度，确认没有爆音。

#### 项目位置

所有操作都在 `/workspace/<项目名>/` 里本地完成，不使用云端渲染，不需要登录。项目名用简短的英文或拼音，例如 `promo-video`。目录里已有内容时先查看，不覆盖。

#### 制作步骤

1. 确认需求并建立项目。先确认用途、时长、画幅、要不要声音和风格，再按画幅初始化空白项目：

```bash
mkdir -p /workspace && cd /workspace
hyperframes init promo-video --non-interactive --skip-skills --example blank --resolution landscape
cd promo-video
```

   竖屏把 `landscape` 换成 `portrait`，方形换成 `square`。`--non-interactive` 表示不弹出提问，`--skip-skills` 表示不安装其他技能，`--example blank` 表示从空白画面开始。初始化后会生成 `index.html`、`hyperframes.json` 和 `package.json`。空白模板的根元素带有 `data-composition-id`、`data-duration`、`data-width` 和 `data-height`，在这个基础上改写即可。

2. 写画面前先看 HyperFrames 说明。写 `index.html` 之前，先看下面几个主题，确认时间属性、合成结构、动画写法和渲染方式：

```bash
hyperframes docs data-attributes
hyperframes docs compositions
hyperframes docs gsap
hyperframes docs rendering
```

   需要字幕、叠加层、动效或声音的细节时，再看 `hyperframes/references/` 下对应的说明。

3. 编写 `index.html` 和场景时间。画面用 HTML、CSS 和 GSAP 动画来写。
   - 根元素写明合成编号、时长、帧率和尺寸，例如 `<div id="root" data-composition-id="main" data-start="0" data-duration="15" data-fps="30" data-width="1920" data-height="1080">`。
   - 每个场景是一个带时间的元素，用 `data-start` 写开始时间，用 `data-duration` 写持续秒数，并加上 `class="clip"` 和稳定的 `id`。例如第一个场景 `data-start="0" data-duration="5"`，第二个场景 `data-start="5" data-duration="5"`，两个场景首尾相接。
   - 场景按内容顺序排列：开头点题，中间展开要点，结尾收束或给出结论。每个场景停留的时间要够读完文字。
   - 文字、图形放在安全边距以内，字号不低于默认规格。

4. 动画保持可重复。同一时间点每次渲染都得到同一画面。
   - 动画只用和合成时间线绑定的 GSAP 时间线。时间线用 `gsap.timeline({ paused: true })` 创建，并登记到 `window.__timelines["main"]`，键名和根元素的 `data-composition-id` 一致。第三个参数可以写绝对时间，例如 `tl.to("#scene-1", { opacity: 0, duration: 0.8 }, 4.2)`。
   - 不使用 `Math.random()`、没有固定种子的噪声，或没有结束条件的 `setInterval`。
   - 字体、图片、音频和 GSAP 放在项目里，或随项目一起打包。GSAP 可以装在项目里，用 `node_modules/gsap/dist/gsap.min.js` 引用。引用网络字体或网络脚本时，先确认渲染时能加载，否则改用本地文件。
   - 中文文字要确认字体能显示，截图里不能出现方框。

5. 用 `hyperframes check` 检查合成结构。它会检查时间线、场景边界和缺失素材：

```bash
hyperframes check
```

   报错时，例如属性写法不对、片段重叠、选择器找不到元素、根元素缺少 `data-composition-id` 或尺寸、时间线没有登记，就修改 `index.html`，再运行一次 `hyperframes check`，直到没有错误。警告逐条看，影响画面的就改。

6. 用截图检查画面。正式渲染前，导出几个关键时间点的截图，检查样式、对齐、安全边距和文字是否清楚：

```bash
hyperframes snapshot --at 0,3,7,11,14 -o snapshots/
```

   `--at` 后面是秒数，按片子的场景挑选：每个场景的中间、场景切换前后、开头和结尾。命令输出会列出截图路径，并生成一张拼图 `contact-sheet.jpg`。逐张打开查看。需要用户确认画面时，把一张审片截图作为附件发到这个聊天框。发现问题就修改，再检查、再截图。

7. 先出草稿，再渲染最终成片。草稿用于快速查看：

```bash
hyperframes render -o draft.mp4 --quality draft --workers 1
```

   看过草稿，确认节奏、动效和文字没有问题后，再渲染最终成片。最终渲染放到后台运行，并把日志写到文件，避免长时间渲染占住操作：

```bash
bash -c 'set -m; HYPERFRAMES_RENDER_DETACHED=1 node "<VIDEOS_DIR>/hyperframes/scripts/grok-cli.mjs" render -o final.mp4 --quality looks --workers 1 < /dev/null > render.log 2>&1 &'
```

   查看进度：

```bash
tail -n 10 render.log
```

   等到日志显示渲染完成、已经生成输出文件，再继续。`--quality looks` 是最终成片使用的画质。渲染后用 `ffprobe` 实测 `final.mp4` 的时长、分辨率、帧率和是否有音轨。

8. 检查文件大小。

```bash
ls -lh final.mp4
```

   大小检查只用来判断原件能不能作为附件发送，不是默认压缩的理由。聊天附件上限约为 25 MB。无论文件多大，都先尝试发送原件 `final.mp4`。只有原件确实无法作为附件发送时，才另做一份压缩副本：

```bash
"<VIDEOS_DIR>/motion-video/vm/encode_for_chat.sh" final.mp4 chat_final.mp4
```

   这个脚本用 H.264 限制码率编码，音频用 AAC，并写入 `+faststart` 信息，方便打开后立即播放。它把结果写到第二个参数指定的文件。不要把原件路径作为输出，也不要覆盖 `final.mp4`。

9. 把成片原件发到这个聊天框。把最终视频原件 `final.mp4` 作为附件发到这个聊天框。不要用 `draft.mp4`、截图或压缩副本代替原件。只有原件无法作为附件发送时，才发送压缩副本 `chat_final.mp4`，并说明这是压缩副本，原件仍保留在项目里。

   发送时说明视频主题、时长、画幅、分辨率、帧率、有没有声音，以及主要场景。

详细步骤、命令说明和画面示例在 `motion-video/SKILL.md`。压缩副本的脚本在 `motion-video/vm/encode_for_chat.sh`。

### 从零制作：React / Remotion 视频

适合用 React 组件写视频，或者已经有 Remotion 项目。也适合字幕、地图动画、可复用的视频组件、多媒体处理，以及基于 Remotion 的应用。

制作方式：

1. 在 `/workspace/<项目名>/` 建立项目。新建项目和安装依赖按 `remotion-best-practices/remotion-create/REFERENCE.md`。
2. 用 React 组件描述画面。每一帧由当前帧号决定。写法参考 `remotion-best-practices/remotion-markup/REFERENCE.md`。
3. 字幕参考 `remotion-best-practices/remotion-captions/REFERENCE.md`。
4. 静态地图、动画路线、标记和地理讲解参考 `remotion-best-practices/remotion-maps/REFERENCE.md`。
5. 裁剪视频、剪切片段、读取视频信息，参考 `remotion-best-practices/remotion-multimedia/REFERENCE.md`。
6. 预览时渲染有代表性的静帧并查看，把预览图或短预览视频交给用户。
7. 用户要成片、导出或 MP4 时，再渲染最终视频，例如 `npx remotion render <合成id> out/video.mp4`。渲染时写明合成 id。
8. 只改用户要求的项目文件。发现对话之外改过的文件时，不覆盖。

### 剪辑已有素材

适合已经拍到或录到的素材。重点是裁剪、整理结构和加包装，不是根据提示词生成整条视频。

制作方式：

1. 收集素材：屏幕录制、摄像机素材、访谈、活动录像，或用户提供的成片。原件保持不变，复制进项目后再处理。
2. 整理结构：根据内容找出主题，决定保留什么、剪掉什么、按什么顺序排列，找出停顿、跑题和重复镜头，并写出剪辑决定清单。
3. 用 FFmpeg 按时间点截取、批量裁切和拼接。
4. 需要文字、图片、品牌、人名条、图表、转场或可复用模板时，用 Remotion 做叠加和合成。素材放在项目的 `public/` 目录，用 `staticFile()` 引用。
5. 只生成确实缺少的素材，例如配音、背景音乐、音效、插入镜头或封面。
6. 最后处理节奏、字幕、调色、混音，并按平台导出。

按时间点截取一段：

```bash
ffmpeg -i raw.mp4 -ss 00:12:30 -to 00:15:45 -c copy segment_01.mp4
```

拼接已经截好的片段：

```bash
for f in segments/*.mp4; do echo "file '$f'"; done > concat.txt
ffmpeg -f concat -safe 0 -i concat.txt -c copy assembled.mp4
```

### 按对话剪辑有语音的素材

适合长口播、访谈、对着镜头讲话、教程、蒙太奇和旅行素材。

制作方式：

1. 用 `ffprobe` 查看每个素材。
2. 转写。转写会把提取出的音频上传到 ElevenLabs，并消耗 ElevenLabs 额度。第一次转写前告诉用户这一点。素材涉密，或用户不同意云端处理时，不上传。
3. 把转写整理成按短语排列、带时间的文本，作为判断剪辑的主要依据。
4. 先找出说错的地方。
5. 用文字说明看到的内容，并确认内容类型、目标时长和画幅、风格、节奏、必须保留和必须剪掉的地方、动画、调色和字幕。
6. 提出剪辑方案，包括结构、选用哪一条、怎么切、动画、调色、字幕和预计时长。等确认后再剪，除非已经授权一次做完。
7. 多条素材时，为每个段落挑选最好的一条，并按段落顺序排列，不按拍摄顺序排列。
8. 剪辑点落在词的边界上，不在词中间切。每个切点留出余量。片段边界加很短的音频淡入淡出，避免爆音。
9. 需要时再调色、加动画叠加、加音乐和音效、烧录字幕。
10. 先出预览，自己检查切点、字幕、画面和声音，再交给用户。

动画叠加可以用 HTML 动效、React 合成、Manim 图解，或图片序列。字幕放在所有叠加层之后，否则会被挡住。字幕时间按输出后的时间线计算。

### 精致视频制作

用户要求画面特别精致、细节处理完善时，使用下面八种做法之一。它们都是 Videos 的一部分。用户点名了其中一种时，按用户的选择来；没有点名时，按内容、素材和想要的视觉风格选择。选定后完整阅读对应的说明，再按需打开其中的镜头配方、风格指南和模板。

下文的配套路径都相对于 `skills/Videos/`。运行命令时，把 `<VIDEOS_DIR>` 换成本文件所在目录的绝对路径。项目、素材、依赖和成片放在 `/workspace/<项目名>/`，模板和组件复制到项目里再修改。

| 需求 | 选择 | 产出 |
|---|---|---|
| 用真实网页或前端产品做电影感宣传片，或给已有产品片找音效、换音效 | `video-shotcraft/` | Remotion 产品宣传片、单镜头动效；按需导出剪映工程 |
| 做通用的高质量动态图形，改善显得平淡的文字动画、片头或 B-roll | `claude-remotion-skill/` | 横屏或竖屏 Remotion 动效视频 |
| 拆解参考视频、反推提示词、高保真复刻，或用纯代码做多种类型的动画 | `gpt-code-video-skills/` | 拆片档案、联系表、可视化报告、提示词蓝图，或 1080p 动画视频 |
| 用软件本身的真实组件和设计语言做产品片、版本更新片 | `guizang-product-video/` | 接入真实组件的产品视频、原创配乐、音效和封面 |
| 做高能量的动态排版作品集、产品片或片头 | `kinetic-reel/` | 大字排版、HUD 标注、WebGL 图层和卡点配乐的 MP4 |
| 做手绘角色动画、水彩短片或歌词 MV | `painted-animation/` | 水彩与墨线动画 MP4，或循环动画 |
| 先策划广告、品牌片、科幻短片，写剧本和分镜 | `muse-video-skill/` | 剧本、分镜、美术方案、提示词和可交给下游制作的交接包 |
| 制作、精修或重制真 60fps 的 3D 粒子流体或细沙动效宣传片 | `particle-fluid-60fps-video/` | 色彩统一、以细沙粒子流体无缝转场、片尾同步消散的 60fps MP4 |
| 把代码驱动的 Canvas / WebGL / HTML 动效视频渲染为原生 120fps，或将 60fps 工程升级到原生 120fps | `native-120fps-video-render/` | 1920×1080、每帧独立步进的 120fps MP4，以及逐帧差异、冻结帧和封装验收结果 |

#### 电影感产品宣传片：video-shotcraft

适合从网页或前端项目制作完整的产品宣传片，也适合只做一个精致镜头，或只给已完成的视频添加、替换和对齐音效。画面以真实页面截图、2.5D 页面运镜、产品自身的字体和配色为主，转场和动效跟随音乐节拍。

1. 读 `video-shotcraft/SKILL.md`。只处理音效时，直接读 `video-shotcraft/references/sound-design.md` 和 `video-shotcraft/references/sfx-sourcing.md`。
2. 完整宣传片有三种模式：直接使用 `video-shotcraft/template/TEMPLATE.md` 中的 Ink Press 模板；按 `video-shotcraft/references/pipeline.md` 自主创作；按 `video-shotcraft/references/guided-free-creation.md` 与用户共同创作。用户已指定模式或镜头时照做；没有指定时，先做只读的产品检查，再给出推荐并询问。
3. 从 `video-shotcraft/references/shots/` 选镜头卡，共 124 张。用 `video-shotcraft/gallery/api/library.json` 核对名称，再读 `video-shotcraft/demos/` 中对应的实现源码，保留调校过的缓动、时长和停留参数。
4. 把模板复制到工作项目。需要真实页面时，用 `video-shotcraft/assets/scripts/capture-template.mjs` 采集截图和坐标；采集前把客户、个人和内部数据换成虚构或脱敏内容。可复用组件在 `video-shotcraft/assets/lib/`。
5. 每个镜头只突出一种主要动效，关键信息落定后留出阅读时间。品牌字标落定至少停留 1 秒。强节奏音乐先分析节拍再分镜，方法见 `video-shotcraft/references/music-beat-sync.md`。
6. 用 `video-shotcraft/assets/scripts/render-stills-fast.mjs` 批量渲染静帧，对照 `video-shotcraft/references/aesthetic-rules.md` 和 `video-shotcraft/references/final-review.md` 检查。交付前做一次独立终检。
7. 有背景音乐时，按该部分的要求输出带背景音乐的版本，以及去掉背景音乐但保留音效的版本。用户需要剪映工程时，读 `video-shotcraft/references/jianying-export.md`，使用 `video-shotcraft/jianying-export/`。

#### 通用精致动态图形：claude-remotion-skill

适合片头片尾、Logo 动画、宣传片、Reels、Shorts、文字动画、字幕，以及给已有视频叠加图形和 B-roll。也适合改善用户觉得基础、通用或不够专业的视频。默认 30 fps，横屏 1920×1080，竖屏 1080×1920。

1. 读 `claude-remotion-skill/SKILL.md`、`claude-remotion-skill/references/design-rules.md` 和 `claude-remotion-skill/references/motion-patterns.md`。
2. 在工作项目中建立 Remotion 工程，复制 `claude-remotion-skill/assets/theme.ts` 到项目的 `src/theme.ts`，统一颜色、字体、缓动和弹簧参数。
3. 入场优先使用弹簧动画，其他插值使用缓动并限制范围。列表、文字和卡片错开 3–6 帧出现，退场比入场快。场景按背景、素材、图形与文字、调色、颗粒与暗角分层。
4. 没有音效时，把 `claude-remotion-skill/examples/` 复制到工作项目，使用其中的 `scripts/gen-sfx.mjs` 和 `scripts/gen-track.mjs` 合成音效和配乐。完整示例合成在 `claude-remotion-skill/examples/src/`。
5. 渲染关键帧并逐张查看，检查文字溢出、间距、对比度、图层顺序，以及元素是否提前出现或延迟消失。修正后再渲染。默认用 H.264、CRF 17 输出 MP4。

#### 参考视频拆解、复刻与纯代码动画：gpt-code-video-skills

适合用户提供了参考视频，想知道它是怎样制作的、想反推提示词、想复刻或替换其中的主体时。也适合不使用付费生成接口，直接用 Canvas、Remotion、HyperFrames、Manim 或 Three.js 制作 2D/3D 动画、科普解说、动效 Logo 和 MV。支持六种语言。

1. 读 `gpt-code-video-skills/SKILL.md`，进入 `/workspace/<项目名>/` 后运行工具。
2. 拆解参考视频：

```bash
python3 "<VIDEOS_DIR>/gpt-code-video-skills/scripts/video_analyzer.py" analyze /workspace/<项目名>/ref.mp4 -o /workspace/<项目名>/analysis/ref --lang zh-CN
```

   结果包括 `DOSSIER.md`、联系表、波形、分段画面和 `viewer.html`。按 `gpt-code-video-skills/guides/01-video-forensics-pipeline.md` 和 `gpt-code-video-skills/guides/02-visual-source-and-audio-guide.md` 实际查看画面，区分原始素材和后期包装。高速动作可用 `inspect-window` 做密集抽帧和慢放。
3. 复刻或替换主体时，读 `gpt-code-video-skills/guides/03-dossier-and-prompt-reverse-guide.md`、`gpt-code-video-skills/guides/04-production-fidelity-standards.md` 和 `gpt-code-video-skills/guides/05-bilingual-prompt-blueprints.md`。商品镜头优先使用实图，角色保持同一场景中的连贯性，字幕和角标作为独立图层合成。
4. 纯代码制作按 `gpt-code-video-skills/guides/06-code-video-director-sop.md`：确定规格，按帧写分镜，安排主动作、次级跟随和环境微动，固定随机种子渲染，全量渲染前检查 8–12 张关键帧，再合成 48 kHz 立体声配乐和音效。
5. 最终输出通常为 H.264、`yuv420p`、AAC 的 MP4，并用 `ffprobe` 核对。复刻任务还要输出 `DELIVERY_QA.md`，记录时长、口播、转场和字幕的检查结果。

#### 使用真实软件组件的产品视频：guizang-product-video

适合软件产品宣传片、版本更新片和更新日志视频。它把产品的真实组件接入视频，视觉手法从产品自身的功能和设计推导出来，并配原创音乐和动作音效。常见起点是横屏、45–60 秒、中文。

1. 读 `guizang-product-video/SKILL.md`。确认宣传范围、覆盖的平台和视觉风格。
2. 初始化项目。沿用产品设计用 `--style repo`，默认暖白或炭黑风格用 `--style default`，混合两者用 `--style hybrid`：

```bash
python3 "<VIDEOS_DIR>/guizang-product-video/scripts/init_project.py" --output /workspace/<项目名> --style repo --repo /workspace/<产品仓库>
CHROME_PATH=/usr/bin/google-chrome python3 "<VIDEOS_DIR>/guizang-product-video/scripts/check_environment.py" --project /workspace/<项目名> --engine browser
```

3. 按 `guizang-product-video/references/repo-and-style.md` 和 `guizang-product-video/references/component-pipeline.md` 接入真实组件。不要修改原产品代码。
4. 按 `guizang-product-video/references/direction.md` 写 `DIRECTION.md`，提出三个方向，选定一个，并写到每一秒的镜头表。手法参考 `guizang-product-video/references/visual-vocabulary.md` 和 `guizang-product-video/assets/fx-lab/`。
5. 第一帧必须是完整画面。1080p 下界面正文不小于 22 px。产品功能和数字要有依据。
6. 按 `guizang-product-video/references/audio-sourcing.md` 和 `guizang-product-video/references/audio-and-qa.md` 配乐、对齐音效并混音。
7. 按 `guizang-product-video/references/review.md` 查看每秒 2 帧的联系表、每个转场每秒 10 帧的连续画面，以及信息密集镜头的全尺寸画面。运行 `guizang-product-video/scripts/check_delivery.py`。需要封面时读 `guizang-product-video/references/cover.md`。
8. 使用默认样式前，阅读 `guizang-product-video/assets/fallback/SOURCE.md` 中的使用限制。需要做有旁白的新闻简报时，读 `guizang-product-video/extras/news-video/README.md`。

#### 动态排版短片：kinetic-reel

适合作品集、Showreel、产品片和网站片头。风格是窄体大字、HUD 式小字标注、黑与奶油色及青柠色配色，叠加粒子地形、流体纹理、金属结和粒子云等 WebGL 图层。镜头之间多用形状连贯的转场，音乐和画面来自同一条时间线。

1. 创建项目：

```bash
bash "<VIDEOS_DIR>/kinetic-reel/scripts/new_project.sh" /workspace/<项目名>
```

2. 完整阅读 `kinetic-reel/SKILL.md`、`kinetic-reel/references/style-guide.md` 和 `kinetic-reel/references/sound.md`。长片组织方式参考 `kinetic-reel/examples/work-reel-26/`。
3. 写 `STORYBOARD.md`，为每个镜头写明标题、视觉机制、转场和声音。主要部分约占全片 35–40%。只使用用户提供或有依据的数据。
4. 在 `reel/cues.js` 写时间线，在 `reel/reel.js` 写每个镜头。默认 120 BPM，剪切落在拍点，章节切换落在小节上。画面中用到的中文字都要加入字体子集列表。
5. 用 `node render.mjs --sheet=...` 出联系表，用 `--stills=...` 出全尺寸静帧。每章至少一张联系表，每个信息密集镜头一张全尺寸图，每种转场一段连续画面。
6. 运行 `node music/score.mjs` 生成配乐，再渲染全部帧并编码。没有可用 GPU 时给渲染命令加 `--soft-gl`。
7. 用户要把短片做成网站片头时，参考 `kinetic-reel/examples/site-intro/`。只有用户明确要求时才部署。

#### 手绘水彩动画：painted-animation

适合动画短片、卡通、音乐视频、歌词 MV 和循环动画。画面由水彩填色和轻微抖动的墨线组成，角色通过表情和动作表演。默认 1920×1080、24 fps。

1. 创建项目：

```bash
bash "<VIDEOS_DIR>/painted-animation/scripts/new_project.sh" /workspace/<项目名>
```

2. 读 `painted-animation/SKILL.md`，并完整阅读项目中的 `ANIMATION_GUIDE.md`。角色模型参考项目中的 `docs/emotions.jpg` 和 `docs/views.jpg`。
3. 先写 `STORYBOARD.md`，包括故事、世界与色彩变化、角色情绪变化，以及每个镜头中观众需要看懂的内容。除非用户让直接做，先把分镜给用户看。
4. 先确定关键姿势，再补中间动作。动作要有预备和跟随，脚和手持物品要接触到位，每个镜头之间都要有合适的转场。默认不放文字，歌词 MV 的卡拉 OK 字幕和少量音效字除外。
5. 音乐视频读 `painted-animation/references/music-video.md`，用 `painted-animation/scripts/beat_grid.py` 测节拍。歌词 MV 示例在 `painted-animation/examples/xiaozhen/`。
6. 每个镜头至少检查一张联系表，每个关键动作和转场检查一段连续帧，每个承载剧情的表情检查局部放大图。
7. 短片用 `node render.mjs --clip --out=out/video.mp4`；长片分帧渲染后再编码。没有 GPU 时水彩渲染较慢，必要时使用 `--soft-gl`。

#### 前期策划与分镜：muse-video-skill

适合广告、品牌片、产品演示、品牌片头和科幻短片的前期策划。它从导演、编剧、美术、摄影、特效和声音几个方面产出剧本、分镜、美术方向、提示词和交接包。它本身不渲染视频；需要成片时，把策划结果交给上面的某种制作方式。

1. 读 `muse-video-skill/SKILL.md`。项目状态保存在 `/workspace/<项目名>/project-state.json`。
2. 简单的一两个场景用 `muse-video-skill/references/pipelines/fast-track.md`；完整策划用 `muse-video-skill/references/pipelines/default.md`。按需读取 `muse-video-skill/references/roles/`、`muse-video-skill/references/scenes/` 和 `muse-video-skill/references/cases/INDEX.md`。
3. 依次确定需求、故事和角色、色彩与构图、脚本、声音方向和分镜。每个阶段检查角色、场景、光线和镜头之间是否连续。
4. 需要交给视频生成模型时，读 `muse-video-skill/references/model-compiler.md`，用 `muse-video-skill/scripts/validate_compilation.py` 做不产生费用的校验，再用 `muse-video-skill/scripts/export_html.py` 和 `muse-video-skill/scripts/export_handoff.py` 导出。
5. 交付前按 `muse-video-skill/references/meta/verification-checklist.md` 检查。只有用户明确要求并确认费用后，才调用付费生成服务。

#### 真 60fps 粒子流体宣传视频：particle-fluid-60fps-video

配套说明见 `particle-fluid-60fps-video/SKILL.md`。以下内容是 Videos 统一技能的一部分。

适用于把多幕素材或参考风格制作、精修或重制成**真 60fps、无缝粒子流体转场、色彩统一、片尾同步细沙消散**的高质感宣传视频。可用于 3D 粒子流体、金属或矿物质感主体、几何光环，以及主体碎成细沙后重新聚合的画面。

本指南的默认参数适用于近黑背景上的发光主体。像素类参数（抖动、散射、速度）以项目实际分辨率记录；更换分辨率时按比例缩放。下文标注“建议”的数值是便于起步的补充默认值，可按素材调整；未标注的核心参数先按原值使用，再根据检查结果微调。

##### 0. 开工准备与总体顺序

###### 0.1 需要准备的内容

- 各幕原始素材、分镜或节奏表、音乐，以及字幕文本。保留原始素材，所有处理都在项目副本上进行。
- 交付规格：分辨率、画幅、总时长、字幕语言。宽和高取偶数，以兼容 `yuv420p`。
- 工具：FFmpeg / FFprobe，以及 Python（NumPy、Pillow）。先运行 `ffmpeg -hide_banner -h filter=minterpolate`，确认当前 FFmpeg 支持光流补帧。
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

###### 0.2 处理顺序

1. 锁定全片主色板、字幕规范和音乐节拍。
2. 逐幕检查色彩与瑕疵，单独修复有问题的幕。
3. 按节奏拆分子段，逐帧去重，再用双向光流补到 60fps。
4. 在 60fps 时间线上制作像素采样细沙转场和片尾同步消散。
5. 在同一条 60fps 时间线上叠加字幕，对齐音乐和音频淡出。
6. 导出三类校验拼图，修正问题后压制终版，再对终版做封装和画面复核。

先修色彩和瑕疵，再补帧。否则划痕、白噪点会被光流扩散到相邻的插值帧，修复范围更大。原生以 60fps 渲染且每帧都有真实运动的画面，不必再走一遍光流补帧。

###### 0.3 时间线记录

统一用整数帧号记录时间，帧号从 0 开始，区间采用左闭右开 `[start, end)`。60fps 下每帧约 16.667 ms。

- 每个边界用累计时间换算：`boundary = round(time_seconds * 60)`，该段帧数等于相邻边界之差。不要把每段分别取整后的结果累加，避免累计误差。
- 在 `timeline.json` 中记录每幕起止帧、每个转场起止帧、片尾开始消散帧、画面纯黑帧、色板和随机种子。
- 转场如果占用相邻两幕的时间，要提前确定是从两幕中截取重叠时间，还是额外插入转场。两种方式只能选一种，并据此计算总时长。

##### 1. 真 60fps 流畅度：去重帧 + 分段双向光流补帧

###### 1.1 重复帧从哪里来

很多生成视频或外源素材虽然封装为 24/30fps，甚至封装为 60fps，内部仍藏着周期性重复帧。常见原因：

- **生成模型的实际运动帧率较低**：导出时复制帧，把文件补到标称帧率。
- **帧率转换**：24fps 转到 30fps 或 60fps 时采用 3:2 节奏，部分帧被重复显示。
- **变速或停顿**：慢放、变速、时间重映射会重复已有帧。
- **多次转码或拼接**：不同来源的片段混在一起，重复规律会随片段变化。

封装信息只能说明文件每秒存了多少帧，不能说明这些帧是否都有新的运动。直接用 `-r 60` 或 `fps=60` 改帧率，只会继续复制帧；不先去重就做光流补帧，算法会在重复帧之间估计出静止，再在下一组变化帧上突然移动，形成周期性顿挫。

###### 1.2 解码与逐帧检测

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

必须先转成浮点数或有符号整数再相减。直接对 `uint8` 相减会发生回绕，得到错误差值。

| 片段类型 | 去重阈值 | 使用说明 |
|---|---|---|
| 常规运动段 | `1.1–1.2` | 差值低于阈值视为重复帧或仅有压缩噪声的帧 |
| 极缓微动段 | `0.5–0.8` | 保留缓慢漂移、呼吸式悬停等细小变化 |
| 有意设计的静止画面 | 不机械删除 | 保留计划中的停留时长，见下文 |

阈值是起点。先输出整段差值曲线或列表，观察低值是否周期性出现，再抽取阈值附近的帧对比。

检测时建议把当前帧与**上一张保留帧**比较，而不是只与紧邻的上一张原始帧比较。缓慢运动中，连续多帧每次只变化一点，如果只比较相邻原始帧，可能把整段微动全部删掉；与上一张保留帧比较，累积变化达到阈值时就会保留。

全画面平均值可能掩盖局部运动：大面积黑色背景中只有一个小主体在动时，平均值会偏低。遇到这种情况，同时计算前景区域的差值，或查看分块差值，确认后再决定是否删除。反过来，压缩噪点、闪烁或颗粒可能让实际重复的画面差值偏高，应结合目视判断。

###### 1.3 按节奏拆分子段

若单幕内既有快动作又有缓动悬停，把该幕拆成子段，分别选择阈值去重。拆分位置优先选在动作速度变化、方向改变或音乐节拍处；不同镜头之间必须拆开，不能让光流跨越镜头切换。

每个子段反推真实输入帧率：

~~~text
infps = unique_frames / target_dur
target_frames = round(end_time * 60) - round(start_time * 60)
~~~

其中 `unique_frames` 是去重后、补尾帧之前的帧数，`target_dur` 是该子段在成片中应占的秒数。例如某子段目标时长 2 秒，去重后保留 36 帧，则 `infps = 18`，目标输出为 120 帧。

- 始终保留每个子段的首帧和尾帧，保证与前后子段、转场的画面衔接。
- 相邻子段使用不重叠的原始帧区间。若两段共享一个边界画面，只让其中一段输出该画面。
- 去重后重新连续编号为 `f_0001.png`、`f_0002.png`……，FFmpeg 图像序列遇到编号缺口会提前停止。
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

###### 1.4 补尾帧与双向光流补帧

每个子段末尾多复制 **2 帧尾帧**，防止光流插值丢掉最后几帧。这两帧不计入 `unique_frames`，也不改变 `infps`。输出时用 `-frames:v` 精确限制为目标帧数，多出的尾帧会被截掉。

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
| `-framerate <infps>` | 放在输入之前，指定去重后图像序列的输入帧率；可写成 `36/2` 这样的分数 |
| `fps=60` | 输出每秒 60 帧 |
| `mi_mode=mci` | 使用运动补偿插值，沿估计的运动轨迹生成中间画面；`dup` 只复制帧，`blend` 只混合帧，容易产生重影 |
| `mc_mode=aobmc` | 自适应重叠块运动补偿，减轻分块边界和块状变形 |
| `me_mode=bidir` | 双向运动估计，同时参考前后帧的运动，改善遮挡边缘和快速运动处的插值 |
| `vsbmc=1` | 启用可变尺寸块运动补偿，让细节区域和边缘使用更合适的块大小 |
| `format=yuv420p` | 统一中间文件的像素格式 |
| `-frames:v <target_frames>` | 精确控制输出帧数 |
| `-c:v libx264 -crf 12 -preset fast` | 生成高质量中间母带，减少后续合成、再次编码造成的细节损失；文件较大是正常现象 |

光流补帧较慢，先用一个有代表性的短子段试跑，确认参数和画面后再处理全片。每个子段输出后立即检查实际帧数：

~~~bash
ffprobe -v error -select_streams v:0 -count_frames \
  -show_entries stream=nb_read_frames,r_frame_rate,avg_frame_rate,duration \
  -of default=noprint_wrappers=1 out_60.mp4
~~~

如果输出帧数不足，回到该子段检查输入编号、`infps` 和尾帧，不要直接用复制帧把缺的部分补齐。若插值在细线、遮挡边缘或快速旋转处产生扭曲，缩短子段、调整分段点，或把这一小段改为原生 60fps 渲染。

###### 1.5 原生 60fps 时间线铁律

- 转场桥接、粒子运动、字幕动效、光环动画和片尾消散全部在 60fps 时间线上逐帧计算和渲染。
- 动画位置按 `time = frame / 60` 计算。速度使用每秒为单位，不要把按 30fps 调好的“每帧位移”原样搬到 60fps，否则速度会翻倍。
- 拼接前统一所有片段的分辨率、帧率、像素格式和时间基。建议逐段解码后在统一时间线上合成，或使用 `concat` 滤镜重新编码。
- 不在低帧率成片上硬拉帧率，也不要对已经合成好字幕和粒子的成片再次做全片光流补帧。
- 检查时同时看文件帧率和实际画面变化。有意停留的画面允许重复，运动中的画面不应出现周期性停顿。

##### 2. 无缝细沙粒子流体转场（告别黑切与重影）

###### 2.1 为什么使用粒子流体

- **黑切**会突然中断画面和运动，打断沉浸感。
- **普通线性叠化**会让两幕完整画面同时半透明地叠加，主体轮廓不同的时候容易出现双曝光、重影和灰尘鬼影。
- **像素采样粒子流体**把上一幕的真实像素变成细沙，沿连续轨迹流动，再聚合成下一幕。转场期间画面仍由同一批有颜色、有运动方向的颗粒构成，材质和色调保持一致。

###### 2.2 前景粒子采样

1. 取上一幕尾帧 `A` 与下一幕首帧 `B`。两帧必须与最终时间线中紧邻转场的画面完全一致，并已完成色彩修复。优先从无损帧或 CRF 12 母带提取。
2. 对 0–255 的 RGB 值，选取 `max(R, G, B) > 6` 的前景像素。使用最大通道值可以保留较暗但饱和的彩色细节；若只用加权亮度，深蓝、深红等暗色可能被漏掉。
3. 采样约前景像素数量 `1.15×` 的粒子。可以先覆盖全部前景像素，再随机补采约 15%，使颗粒更密、边缘更自然。
4. 给每颗粒子附加 `±0.45px` 的亚像素抖动，颜色保留该像素的原始 RGB。
5. `A` 和 `B` 分别采样。两者前景面积不同，粒子数量可以不同，下一步再做映射。

前景像素很多时，`1.15×` 会产生数百万粒子。此时可先按均匀网格或随机方式降低两帧的采样密度，并在项目记录中写明；先用单帧测试内存和渲染时间。若背景不是近黑色，或背景本身有较亮纹理，应先提供前景遮罩，不能直接套用阈值 6。若某一帧完全没有前景，停止并检查该帧，避免空数组导致渲染失败。

###### 2.3 空间近邻排序匹配

随机配对会让粒子满屏乱飞、轨迹大量交叉。用联合空间秩让相邻颗粒成群流动：

~~~text
score = rank(x) * 1.0 + rank(y) * 0.72
~~~

- `rank(x)`、`rank(y)` 分别是粒子按横坐标、纵坐标排序后的名次。建议把名次归一化到 0–1，使不同数量的粒子可以比较。
- 横向权重为 `1.0`，纵向权重为 `0.72`，整体上从左到右推进，同时兼顾上下位置。
- 对 `A`、`B` 的粒子分别按 `score` 排序。
- 以 `A` 的排序结果为基准，把第 `i` 颗粒子按索引线性映射到 `B`：

~~~text
u = i / (N_A - 1)                 # N_A > 1；只有一颗粒子时 u = 0
j = u * (N_B - 1)
j0 = floor(j)
j1 = min(j0 + 1, N_B - 1)
w = j - j0
target = (1 - w) * B[j0] + w * B[j1]
~~~

目标坐标 `(tbx, tby)` 和目标颜色 `tbc` 都用同一组索引和权重插值。若 `B` 的粒子明显多于 `A`，只从 `A` 映射可能漏掉 `B` 的部分细节；可增加 `A` 的采样数量，或让转场粒子总数至少覆盖两帧中较大的一方。增加粒子时，从原有采样中补充，并保持颜色来自真实像素。

###### 2.4 错峰缓动、旋涡与离散漂移

设转场归一化时间为 `t ∈ [0, 1]`。渲染第 `k` 帧、共 `N` 帧时，取 `t = k / (N - 1)`，确保首帧为 0、末帧为 1。

给每颗粒子分配固定的随机相位 `phase ∈ [0, 1]`：

~~~text
local = clip((t - 0.06 - 0.16 * phase) / 0.72, 0, 1)
e = local^2 * (3 - 2 * local)
env = sin(π * e)
~~~

- `0.06`：转场开始后短暂保持原画面。
- `0.16 * phase`：粒子错峰起步，最早在 `t = 0.06`，最晚在 `t = 0.22` 开始。
- `0.72`：每颗粒子的运动时长；最早在 `t = 0.78` 到达，最晚在 `t = 0.94` 到达。
- `smoothstep`：起止速度为零，避免突然启动或停止。
- `env`：起点和终点为 0，中段最大，保证附加扰动不会破坏起止画面。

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

`center` 可取两帧前景质心之间随时间插值的位置。每颗粒子的 `direction` 在初始化时随机生成并固定，不要每帧重新随机，否则会出现闪烁。若旋涡方向与前后镜头的运动方向相反，可统一取负号，但全片同类转场保持一致。

###### 2.5 平均叠加渲染（Average Splat）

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

###### 2.6 首尾各 10% 与原始底片咬合

首尾各 10% 时长用 `smoothstep` 平滑混入原始 `A` / `B` 底片：

~~~text
S(x) = x^2 * (3 - 2*x)，x 先限制在 [0, 1]

0 ≤ t < 0.1：
    frame = (1 - S(t / 0.1)) * A + S(t / 0.1) * particles
0.1 ≤ t ≤ 0.9：
    frame = particles
0.9 < t ≤ 1：
    frame = (1 - S((t - 0.9) / 0.1)) * particles + S((t - 0.9) / 0.1) * B
~~~

这里的局部混合只用于让粒子画面与单张原始底片衔接，不是让 `A` 和 `B` 两张完整画面互相叠化。`t = 0` 时输出必须等于 `A`，`t = 1` 时必须等于 `B`。如果转场期间前后两幕本身仍在运动，应使用对应时刻的连续底片，并确保粒子端点与这些底片一致。

###### 2.7 参考实现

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

###### 2.8 转场接入时间线

- 先渲染 `t = 0、0.1、0.25、0.5、0.75、0.9、1` 的预览，确认形状、颜色和运动方向，再渲染全部帧。
- 转场首帧和尾帧若与正片重复放置，会多出停顿。接入时明确去重：可以让转场替代上一幕尾帧和下一幕首帧，或在转场中省去重复端点，并同步更新总帧数。
- 音乐重拍建议对齐粒子扩散到聚合之间的视觉峰值，通常在转场中段。

##### 3. 全片色温统一与局部瑕疵治理

###### 3.1 开工前锁定主色板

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

###### 3.2 单幕隔离诊断

逐幕抽取开头、中间、结尾和运动最强的画面。发现异常时，把该幕单独拆出，先判断问题属于哪一类：

| 现象 | 诊断方法 | 修复方法 |
|---|---|---|
| 色温偏暖或偏冷 | 与基准幕并排比较中性区域、主体反光和发光区域；分别查看 R、G、B 通道均值及直方图 | 对该幕做分通道增益或曲线调整。偏暖通常表现为 R 偏高、B 偏低；小幅降低 R 或提高 B，逐步复检 |
| 暗部泛灰 | 检查背景区域的 RGB 分布；原本应为黑的区域整体高于黑位，或直方图暗部被抬起 | 重新设定该幕黑位，把低于黑位的背景压回纯黑，并在暗部重建细沙纹理 |
| 高频白色噪点、划痕 | 查看全尺寸单帧和连续帧；区分只出现一两帧的闪点、固定位置的划痕和随主体移动的正常高光 | 用时间邻域或空间邻域修复局部区域，保留主体边缘和正常高光 |

通道重校的建议流程：

1. 在当前幕和基准幕中选取同类区域，例如背景、主体中间调、发光区域。
2. 比较各区域的通道比例，计算初始修正量。
3. 使用 `colorbalance`、`curves` 或 NumPy 对 RGB 通道做小幅调整。每次只改一项，避免同时大幅改变饱和度、对比度和色温。
4. 修正参数固定应用于整幕；如果同一幕内色温持续变化，再拆成更短的子段，或对参数做平滑插值，避免闪烁。
5. 与前后幕并排检查，确认主体材质和主题发光色没有被改掉。

暗部细沙重塑的建议流程：

1. 根据当前幕背景测量黑位 `black`。把 RGB 转为浮点数后，按 `clip((rgb - black) / (255 - black), 0, 1)` 重新映射；需要保留高光时，只对暗部应用平滑权重。
2. 用主体或前景遮罩保护主体细节，避免把暗色材质一起压没。
3. 在需要保留质感的暗部区域，用固定种子生成细小颗粒，颜色取主题色的低亮度版本。
4. 颗粒应随主体或背景运动保持时间连续性。不要每帧生成完全独立的强噪声。
5. 最外缘和最终应为纯黑的背景仍保持 `#000000`。

白色噪点和划痕的修复：

- 短暂闪点：比较前后帧，用相邻正常帧的对应区域替换，注意运动补偿或选择主体变化很小的帧。
- 细小静态噪点：对局部使用小范围中值滤波，只替换检测到的异常像素。
- 较长划痕：逐段确定范围，使用局部修补；不要对整幅画面做强模糊。
- 修复后连续播放，确认没有留下涂抹痕迹、闪烁或缺失的边缘。

该幕合格后再进入 60fps 补帧与拼接。不要靠全片滤镜遮掩单幕问题，因为这会破坏原本正常的幕。

###### 3.3 字幕层级、字距与安全边距

- 所有字幕在统一的 60fps 时间线上渲染，入场、停留和退场都按帧计算。
- 建立固定的文字层级：主标题、副标题、正文或说明字幕。每层固定字体、字号、字重、颜色和行距，全片不随意更换。
- 字距保持克制统一。中文正文使用正常字距；只有短标题可适度增加字距。逐字检查换行，避免把词语拆开或让标点出现在行首。
- 建议安全边距：横屏和竖屏的四周至少保留画面宽度或高度的 5%；面向竖屏平台时，额外避开顶部状态栏、底部描述区和右侧按钮区。项目或平台有更严格要求时，以该要求为准。
- 字幕避开主体、光环中心和粒子密集区域。背景复杂时使用轻微阴影或局部暗色衬底，保证对比度。
- 字幕停留时间要足够读完。转场期间尽量减少同时出现的文字，避免文字与两幕主体交叉。
- 片尾文字属于需要同步退场的视觉元素。确定它是随主体一起化成细沙，还是在消散开始前已经退场，不能在画面归黑后残留。

##### 4. 片尾主体与几何光环同步消散

结尾不能出现“主体已经散开，但装饰光环、背景光效或文字还僵硬停留”的割裂感。开始片尾前，列出所有仍可见的图层：主体、几何光环、背景光效、粒子和文字。

###### 4.1 确定同步起点

在主体开始爆发散开的同一帧，启动光环和其他辅助光效的腐蚀。把这一帧记为 `end_start`。

准备片尾时，分别保存：

- 消散开始前的完整画面，用于核对起点。
- 主体层，用于主体自身的碎裂。
- 仅含光环、背景光效等残留元素的图层，用于下面的腐蚀和微粒发射。

如果只能拿到合成后的画面，可在主体开始消散的帧上用遮罩分离主体与光效。不要等到主体已经散完，才从剩余画面开始处理光环。

###### 4.2 提取亮度与计算中心

从光效层提取亮度图。可使用加权亮度：

~~~text
L = 0.2126 * R + 0.7152 * G + 0.0722 * B
~~~

对暗色但饱和的光效，也可以使用 `max(R, G, B)`，但同一项目内保持一致。设定一个很低的阈值去掉近黑噪声，得到有效亮像素。按亮度加权计算质心：

~~~text
cx = sum(x * L[y, x]) / sum(L[y, x])
cy = sum(y * L[y, x]) / sum(L[y, x])
r = sqrt((x - cx)^2 + (y - cy)^2)
θ = atan2(y - cy, x - cx)
r_norm = clip(r / r_max, 0, 1)
~~~

`r_max` 可取有效光效像素半径的最大值，或取较高分位数以减少孤立噪点的影响。若光效层完全为空，跳过光效粒子；若质心附近出现半径为 0 的粒子，为其指定一个固定的默认方向。

###### 4.3 多尺度有机腐蚀遮罩

~~~text
erode_map = 0.58 * fine_noise + 0.24 * (1 - r_norm) + 0.18 * ang_wave
~~~

三个分量都归一化到 `[0, 1]`，权重之和为 1：

- `fine_noise`（0.58）：随机细沙噪点，决定主要的颗粒状破碎边缘。建议混合单像素噪点和稍大尺度的平滑噪点，让边缘既细碎又有自然团块。
- `1 - r_norm`（0.24）：径向权重。外沿的值较小，因此略早剥落。
- `ang_wave`（0.18）：角向波纹。可用 `0.5 + 0.5 * sin(k * θ + φ)`，其中 `k` 取整数，保证 `θ` 从 `π` 到 `-π` 时连续。

腐蚀图在片尾开始时生成一次并固定使用。设腐蚀进度为 `p`，从 0 增长到略大于 1：

~~~text
visible = erode_map > p
~~~

需要柔和边缘时，可在阈值附近使用很窄的过渡带；过渡带也必须在结束前完全归零。未被腐蚀的区域保留原光效，已腐蚀的区域移除原光效，并由对应位置释放的微粒接替。

###### 4.4 按亮度采样并发射微粒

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
| 径向向外 | `35–175 px/s` | `(cos θ, sin θ)` |
| 切向旋散 | `15–70 px/s` | `(-sin θ, cos θ)`，全片统一旋转方向 |
| 轻微上浮 | `-35 ~ -5 px/s` | 图像坐标中负的 y 方向表示向上 |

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

1. 计算距消散开始的时间 `tau`。
2. 用腐蚀图保留尚未剥落的光效。
3. 只绘制 `release ≤ tau < release + life` 的微粒。
4. 微粒位置为 `pos + vel * (tau - release)`，颜色乘以随生命周期递减到 0 的系数。
5. 2px 火花可在相邻的 2×2 像素范围内绘制；绘制时检查边界。
6. 合成主体层、光效层和微粒层，并确认各层都在同一时间推进。

###### 4.5 收进纯黑与音频淡出

- 在片尾适度延展 **+0.5 秒**，让最后一批漂浮细沙完全沉入纯黑 `#000000`。60fps 下这 0.5 秒对应 30 帧。
- 预先计算最后一颗微粒的消失时间：最晚释放时间加最长生命周期。延展段要覆盖剩余微粒；如果仍有残留，调整释放或衰减安排，不能在最后一帧突然切黑。
- 消散结束阶段对所有残留视觉层做平滑收束。到达纯黑点后，检查解码画面的 RGB 值；背景、光晕、字幕和粒子都必须为零。
- 音频尾音使用平滑 `qsin` 淡出曲线，淡出的结束点与画面首次完全纯黑的时刻严格对齐。

例如画面在第 20.0 秒开始消散，22.0 秒时主体和光效基本消失，再延展 0.5 秒，于 22.5 秒完全纯黑。若音频淡出设为 1.5 秒，则从 21.0 秒开始：

~~~bash
ffmpeg -i master/audio.wav \
  -af "afade=t=out:st=21.0:d=1.5:curve=qsin,apad" \
  -t 22.5 -ar 48000 -c:a pcm_s16le master/audio_faded.wav
~~~

如果纯黑之后还保留黑场，黑场期间音频保持静音，并把音频补齐到与视频相同的总时长。不要让音频比画面提前结束，也不要在纯黑后留下可听见的尾音。

##### 5. 交付前 QA 闭环与封装验收

###### 5.1 三类必做校验拼图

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

需要在拼图上标注帧号且当前 FFmpeg 支持 `drawtext` 时，可在缩放前加入相应滤镜；也可以用 Pillow 读取导出的帧并写入帧号。记录每张拼图对应的帧号范围。时间轴抽帧不一定包含最后一帧，最后一帧要另外导出检查。

###### 5.2 终版压制

从 CRF 12 母带或无损合成序列生成终版，不要从已经压缩过的交付文件再次压制。CRF 在 20–21 之间选择一个实际数值，例如 20 或 21；命令中不能写 `20~21`。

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

- `-crf 20` 或 `-crf 21`：控制画质与体积。细沙细节多、压缩后出现块状压缩痕迹 时优先用 20。
- `-maxrate 16M -bufsize 32M`：限制峰值码率，避免文件过大或播放卡顿。
- `-movflags +faststart`：把 MP4 索引移到文件开头，便于在线播放时快速开始。
- 音视频长度应在压制前对齐。不要依赖 `-shortest` 掩盖长度不一致，它可能截掉片尾。
- 如果输入音频已经包含在母带中，只映射一条最终音轨，避免重复音轨。

###### 5.3 使用 ffprobe 逐项验证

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

- `r_frame_rate = 60/1`，`avg_frame_rate = 60/1`。
- `pix_fmt = yuv420p`。
- 实际视频帧数等于时间线计划的总帧数。元数据缺少帧数时，加 `-count_frames` 并查看 `nb_read_frames`。
- 音画时长一致，起点一致。AAC 编码可能带来极小的时长差异；以不超过 1 帧（约 0.0167 秒）作为建议容差，超出就修正。
- 分辨率和画幅符合交付要求。

检查 `+faststart` 是否生效，可读取 MP4 顶层数据块，确认 `moov` 位于 `mdat` 之前：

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

纯黑检查要针对最终编码文件解码后的画面。有限范围（TV range）的 `yuv420p` 中，黑色对应 Y=16、Cb=128、Cr=128；全范围中黑色对应 Y=0。先确认色彩范围，再解码为 RGB 检查，不能仅凭 Y=16 判断为泛灰。

###### 5.4 修正闭环

1. 记录问题所在的幕、帧号、现象和对应拼图。
2. 回到产生问题的最早环节修复：色彩问题回到单幕调色，顿挫回到去重和分段，转场问题回到采样或匹配，片尾残留回到对应图层。
3. 重新渲染受影响的片段及其相邻边界，再生成终版。
4. 对终版重新导出受影响的拼图并复查；如果改动影响时长，重新检查整条时间线和音频同步。
5. 全部通过后再交付。保留终版、时间线记录和 QA 拼图，便于复现。

###### 5.5 常见踩坑排查速查表

| 现象 | 常见原因 | 处理方法 |
|---|---|---|
| 文件显示 60fps，但播放仍周期性顿挫 | 未去重就补帧，或补帧后又混入低帧率图层 | 检查相邻帧差值，按节奏分段去重；确认所有叠加层都在 60fps 渲染 |
| 缓慢运动被删成跳跃 | 微动段阈值过高，或连续微动被累计删除 | 阈值降到 `0.5–0.8`，与上一张保留帧比较，并检查局部前景差值 |
| 去重后几乎没有删除任何帧 | 压缩噪点使重复帧差值偏高 | 查看差值分布和前景区域，必要时只对检测用副本轻微降噪 |
| 补帧后片段变快或变慢 | `infps` 计算错误，或把补尾帧计入了帧数 | 用补尾帧前的唯一帧数除以目标时长重新计算 |
| 片段末尾缺帧 | 未补尾帧、图像编号中断，或输出帧数设置错误 | 补 2 帧尾帧，检查连续编号，并核对实际输出帧数 |
| 补帧画面出现扭曲、撕裂 | 子段跨越镜头切换，或存在快速运动和遮挡 | 在切换处拆分，缩短子段；严重时原生 60fps 重做该段 |
| 子段接缝处停顿或跳帧 | 边界帧重复或遗漏，分段取整累积误差 | 使用左闭右开区间和累计时间计算边界，逐帧检查接缝 |
| 粒子满屏乱飞、轨迹交叉 | 随机匹配，或空间排序不正确 | 使用联合空间秩分别排序，再按索引线性映射 |
| 转场中段过曝发白 | 粒子颜色使用加法叠加 | 改为 Average Splat，按落入同一像素的粒子求平均 |
| 转场首尾闪一下 | 端点底片不一致，或首尾混合不正确 | 核对 `A`、`B` 与正片相邻帧，检查首尾各 10% 的平滑混合 |
| 暗色前景在转场中消失 | 前景阈值过高，或背景遮罩不合适 | 检查 `max(RGB) > 6`；非黑背景使用单独前景遮罩 |
| 粒子闪烁、抖动不自然 | 每帧重新生成随机相位或散射方向 | 初始化时固定随机参数并记录种子 |
| 某一幕偏暖、泛灰或有白划痕 | 单幕素材本身有问题 | 隔离该幕做通道重校、暗部细沙重塑或局部修复，合格后再补帧 |
| 主体已散开，光环仍停留 | 光环消散启动过晚，或遗漏辅助图层 | 让所有图层在同一帧开始消散，逐层检查片尾 |
| 片尾最后突然变黑 | 延展时间不足，或微粒尚未结束 | 核对最晚释放时间和生命周期，保留 +0.5 秒收尾并平滑衰减 |
| 纯黑后仍有声音，或声音提前结束 | 音频淡出点与画面纯黑点不一致 | 调整 `afade` 的起点和时长，使用 `qsin` 对齐纯黑点 |
| 平均帧率不是 60/1 | 拼接时时间基不同，或存在可变帧率 | 统一各段时间基，在 60fps 时间线上重新合成并使用恒定帧率输出 |
| 音画时长不一致 | 音频未补齐、被截断，或转场改变了总帧数 | 以最终视频帧数计算总时长，重新裁切或补静音 |
| 终版细沙出现块状压缩痕迹 | 多次有损压缩，或终版码率不足 | 从 CRF 12 母带重新压制，优先使用 CRF 20，并检查码率限制 |
| 在线播放开始慢 | 未启用 `+faststart` | 重新封装并加入 `-movflags +faststart`，再检查 MP4 数据块顺序 |

##### 6. 交付清单

- [ ] 全片色板已锁定，单幕瑕疵已在补帧前修复。
- [ ] 已按节奏分段去重并完成双向光流补帧，所有动画层均在原生 60fps 时间线上渲染。
- [ ] 每个转场首尾与正片一致，中段无过曝、重影或黑闪。
- [ ] 字幕层级、字距和安全边距统一。
- [ ] 片尾所有视觉元素同步消散并归于纯黑，音频 `qsin` 淡出与纯黑点对齐。
- [ ] 三类校验拼图已全部检查，问题已修复并复查。
- [ ] `ffprobe` 验证通过，终版使用规定的压制参数并启用 `+faststart`。

#### 原生 120fps 代码视频渲染：native-120fps-video-render

配套说明见 `native-120fps-video-render/SKILL.md`。以下内容是 Videos 统一技能的一部分。

将代码驱动的 Canvas / WebGL / HTML 动效视频（含鼠标交互、弹簧物理、嵌入动态底片）渲染为**真 120fps**（1920×1080、`120/1` 帧率、零重复帧）成片的标准流程。适用于新建 120fps 项目，或将现有 60fps 工程无损扩展出原生 120fps 版本。

##### 核心原则

1. **禁止假 120fps**：不要用 FFmpeg `-r 120` 简单复制 60fps 帧。鼠标轨迹、画卷物理、UI 动效和底片素材都必须在 `120fps` 时间轴上原生逐帧采样。
2. **固定物理子步进（240Hz）**：物理积分步长固定为 `DT = 1 / 240`，子步数设为 `SUB = 240 / FPS`（60fps 时每帧 4 步，120fps 时每帧 2 步）。这样 60fps 与 120fps 的弹簧惯性、拖拽位移、停稳时刻完全一致，不因帧率翻倍而漂移。
3. **时间驱动而非帧数驱动**：
   - 通过查询参数切换帧率：`const FPS = new URLSearchParams(location.search).get('fps') === '120' ? 120 : 60; const N = DURATION * FPS;`
   - 所有事件提前量、停留时长按秒换算（如 `Math.round(0.1 * FPS)`），禁止写死帧数（如 `6`）。
   - 胶片颗粒等固定节奏噪声按 60Hz 索引：`grains[Math.floor(f * 60 / FPS) % 8]`，避免 120fps 下闪烁加快一倍。

##### 步骤一：动态底片双向光流补帧到 120fps

如果 Canvas 内嵌有 24fps / 30fps 生成视频或实拍镜头，需先离线补帧为 120fps 序列（目标帧数与 60fps 满足 `T_120 = 2 * T_60 - 1`）：

1. 用 FFmpeg 将原始底片拆成高质量源帧序列（必要时裁齐 1920×1080）。
2. 用 OpenCV 双向光流（`cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)`）按目标浮点位置 `s = o * (n - 1) / (T - 1)` 生成中间帧：
   - 缩放到 `480×270` 并轻度高斯模糊（3×3）后分别计算前向光流 `fa(A→B)` 与后向光流 `fb(B→A)`，再放大回 `1920×1080` 并按 `W / sw` 缩放矢量幅值。
   - 分别用 `cv2.remap(..., cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)` 对 `A`、`B` 做双向变形，再 `cv2.addWeighted(wa, 1 - t, wb, t, 0)` 融合。
   - 多进程分块并行（`multiprocessing.Pool`，每个进程开头设 `cv2.setNumThreads(1)` 防线程争抢），保存为 JPEG（quality 93）到 `frames_120/<clip>/%04d.jpg`。
3. 场景内按当前帧率切换目录与帧索引：
   - `const FRAME_DIR = FPS === 120 ? 'frames_120/' : 'frames_60/';`
   - `frameIdx = clamp(Math.round((t - clip.t0) * FPS), 0, clip.n - 1)`

##### 步骤二：Playwright 多 Worker 确定性 120fps 渲染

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

##### 步骤三：120fps 强制验收（QA）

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

#### 21 种视觉动效风格模块：fx-frame-by-frame 至 fx-sketch-color-splash

这 21 个模块中，前 20 个来自同一条视觉效果展示视频，第 21 个来自另一条视觉效果展示视频；每个模块说明一种视觉风格的画面特征、核心参数、分步实现、镜头与光影控制、常见踩坑和验收检查。它们是同一个 Videos 技能的组成部分，详细说明分别在对应目录的 SKILL.md 中。Videos 现共有 35 个模块：14 个制作与剪辑技能和 21 个视觉动效风格技能。

| 序号 | 风格 | 目录 | 核心技法与参数 | 适用场景 |
|---|---|---|---|---|
| 1 | 逐帧手绘 / FRAME BY FRAME | `fx-frame-by-frame/` | 铅笔粗稿、描线、水彩逐帧上色；12fps 一秒重画 12 张；boiling line 抖动；镜头边走边画的立体环境 | 手作感片头、绘本风短片、创作过程展示 |
| 2 | 等轴 2.5D / ISOMETRIC | `fx-isometric-25d/` | 正交投影等轴网格；道路有机生长；建筑、树木、摩天轮弹性弹起；昼夜光照切换，窗户路灯逐一点亮；镜头升降 | 城市与园区介绍、产品生态图、地图展示 |
| 3 | 扁平矢量无限推镜 / FLAT VECTOR | `fx-flat-vector-zoom/` | 贝塞尔曲线与矢量插值；德罗斯特式无限循环推镜；指数缩放对齐 | 软件产品宣传、循环背景、片头片尾 |
| 4 | 线条动画山脊 / LINE ART | `fx-line-art-terrain/` | 900 根发光金色细线；噪声波形位移形成连绵山脊；镜头与光球沿路径滑行 | 科技片头、音乐可视化、氛围片 |
| 5 | 3D 渲染 / 3D RENDER | `fx-3d-studio-render/` | 光线追踪与 PBR；物理碰撞弹跳；金色圆环旋转落定；玻璃反射折射；景深与柔光箱布光 | 产品展示、美妆饰品广告、电商动画 |
| 6 | 形变动画 / SHAPE MORPH | `fx-particle-shape-morph/` | 7000 个发光三维粒子；Curl/Perlin 图形噪声；弹性缓动；点云目标变形与金色爆炸聚散 | 品牌标志演绎、主题发布、片头片尾 |
| 7 | 贴纸风科普 / STICKER EXPLAINER | `fx-sticker-explainer/` | 白色模切边剪贴纸板；反光扫过；落下回弹与投影变化；镜头跟滑；虚线马赛克箭头流程图 | 科普讲解、步骤说明、功能流程 |
| 8 | 赛博朋克 HUD / CYBERPUNK HUD | `fx-cyberpunk-hud/` | LiDAR 三维点云城市；扫描波脉冲；罗盘、高度速度刻度带、雷达、准星；目标锁定框 | 科技发布、游戏预告、未来城市概念片 |
| 9 | 拼贴剪贴 / COLLAGE CUT-OUT | `fx-collage-cutout/` | 撕纸边缘、网点印刷、拍立得、压纹胶带、红印章；分层真实光影；定格 12fps；秒针扫过收尾 | 复古片头、文化与音乐内容、活动回顾 |
| 10 | 弥散渐变玻璃拟态 / AURORA · LIQUID GLASS | `fx-aurora-liquid-glass/` | 极光混色渐变；毛玻璃卡片；液态玻璃折射、放大与色散；SDF 融合 | 应用界面展示、科技品牌片、优雅片头 |
| 11 | 几何构成包豪斯 / BAUHAUS · ANAMORPHIC | `fx-bauhaus-anamorphic/` | 原色几何构成；三维悬浮与柔和投影；120 BPM 节奏；变形透视对齐拼成海报 | 设计展、品牌视觉片头、字体海报演绎 |
| 12 | 复古 Synthwave / SYNTHWAVE · VHS | `fx-synthwave-vhs/` | 80 年代步进动画；霓虹线框网格低空飞行；条纹落日；铬金字；扫描线、色差与 VHS 跟踪抖动 | 复古音乐视频、游戏预告、怀旧主题 |
| 13 | 像素风 / PIXEL ART | `fx-pixel-art/` | 304×171 画布与最近邻整数倍放大；Bayer 矩阵抖动；色彩索引表；阶梯状像素光照 | 游戏宣传、复古片头、像素风短片 |
| 14 | 液态流动 / LIQUID MOTION | `fx-liquid-motion/` | 镜面铬 HDRI 反射光线追踪；Metaball/FLIP 流体与皇冠水花；分裂融合；浅景深；凝固成标志 | 品牌标志演绎、高端广告、产品发布 |
| 15 | 综艺花字 / VARIETY CAPTIONS | `fx-variety-captions/` | 多层描边加立体挤出阴影；弹性跳动；拟声字；表情贴纸；卡点排版；闪白冲击帧 | 综艺剪辑、搞笑短视频、口播强调 |
| 16 | 真实页面 2.5D 推镜 / PAGE CAMERA | `fx-page-camera/` | CSS 3D 透视舞台与 Z 轴视差；低角度掠过；景深切换；镜面反射；屏幕穿透转场 | 软件产品宣传、功能演示、版本更新片 |
| 17 | 数据新闻 编辑风 / EDITORIAL DATA | `fx-editorial-data/` | 米白纸面大字排版；黑框正文栏；自绘图表；滚动 KPI 数字；荧光笔；镜头跟读 | 数据报告、年度总结、新闻解读 |
| 18 | 水墨国风 / INK WASH | `fx-ink-wash/` | 宣纸墨滴扩散；层叠连绵山峦；笔触成形；墨雾推进；留白构图；朱印落款 | 国风品牌片、文化诗词视频、节日片头 |
| 19 | 黏土定格 / CLAYMATION | `fx-claymation/` | 定格 12fps 与手工帧抖动；次表面散射与哑光黏土；指纹凹凸与接缝；微缩棚拍灯光 | 儿童内容、吉祥物、手工感广告 |
| 20 | 蓝图工程图 / BLUEPRINT | `fx-blueprint-reveal/` | 三维技术线框与隐藏线；尺寸标注与引线；零件装配；扫描线把蓝图切换为 PBR 实物 | 产品发布、工业设计、技术讲解 |
| 21 | 黑白素描虹彩染色一镜到底 / SKETCH COLOR SPLASH | `fx-sketch-color-splash/` | 3D 黑白交叉排线与墨线描边；虹彩液滴撞击染色；彩色丝带；穿物推镜；形态连续变形；尺度反转揭示；60fps | 音乐视频、艺术展览、创意品牌片 |

使用方法：

- 用户点名某种风格，或参考视频、分镜中出现上述画面特征时，先在表中找到对应目录，完整阅读该目录的 SKILL.md，再开始制作。
- 风格模块只决定画面风格、参数和效果实现，不替代制作方式。仍需按本技能选择 HTML、Remotion、Three.js/WebGL 或素材剪辑来负责主时间线和最终输出。
- 一条视频可以组合多种风格，但每个镜头只采用一种主风格，并在项目中统一画幅、帧率、字体和声音。定格类风格（逐帧手绘、拼贴剪贴、黏土定格）保持 12fps 节奏，不要用补帧抹平。
- 模块中的参数是默认基准，用户有明确要求时以用户要求为准。
- 最终渲染前按对应模块的 QA 清单检查关键帧和连续帧，完成后把视频原件作为附件发到这个聊天框。

#### 组合使用，做出精致且细节完整的视频

选一种做法负责整片的主时间线和最终输出，其他做法提供策划、素材、局部镜头或细节规范。不要把互相冲突的动画规则同时套在同一个镜头上。

- **电影感产品宣传片**：需要深入策划时，先用 `muse-video-skill/` 写故事和分镜；用 `video-shotcraft/` 负责整片和产品镜头；片头、数据卡或字幕可用 `claude-remotion-skill/` 的文字和分层手法。两者都用 Remotion，可以在同一个项目里组合，但要统一主题、帧率和依赖版本。
- **真实软件演示**：用 `guizang-product-video/` 接入真实组件并负责整片；需要抽象开场或结尾时，用 `video-shotcraft/` 或 `kinetic-reel/` 单独渲染片段，再拼接到主片。
- **复刻参考视频**：先用 `gpt-code-video-skills/` 拆解镜头、节奏、转场和声音，再按目标风格选择制作方式；完成后把新片和参考片的对应画面放在一起比较。
- **手绘动画或动态排版**：分别以 `painted-animation/` 和 `kinetic-reel/` 为主。保留各自的视觉规则，例如手绘动画默认不放文字，动态排版以文字为主角。
- **粒子流体宣传视频**：用 `particle-fluid-60fps-video/` 统一处理 60fps 去重补帧、细沙粒子流体转场、色温和片尾消散；其他做法提供的素材也要先按该部分完成单幕排雷，再进入同一条 60fps 时间线。
- **原生 120fps 代码视频**：由原有的 Canvas / WebGL / HTML 做法或视觉动效风格负责画面设计，再用 `native-120fps-video-render/` 负责统一的 120fps 渲染与验收。升级后的 120fps 版本需要重新按 120fps 采样鼠标轨迹、物理、UI 和动态底片，并以该模块的交付规格验收；刻意保留定格节奏的视觉风格仍需保持其原有的定格表现。
- **已有实拍或口播素材**：先按“剪辑已有素材”或“按对话剪辑有语音的素材”剪出主体，再用上述做法制作片头、解释动画或片尾，最后统一调色、字幕和声音。

组合时按下面的顺序推进：

1. **统一设计**：在项目中记录时长、画幅、帧率、字体、字号层级、配色、间距、圆角、光线和声音方向。所有片段使用同一套设计。
2. **分镜与风格帧**：为每个镜头写明画面、动作、时长、转场和声音。先做 2–3 张代表性风格帧，确认质感后再做全部镜头。
3. **统一时间线**：先确定音乐或旁白的节奏，再安排切点。不同引擎渲染的片段使用相同的分辨率和帧率，拼接时检查首尾帧。
4. **逐镜头细化**：检查主动作、次级动作和环境细节；重要信息出现后留足阅读时间；避免重复使用同一种入场和转场。
5. **声音**：分别处理旁白、音乐和音效，让动作音效对准发生的帧，音乐在人声出现时降低，避免爆音和削波。
6. **最终渲染前检查**：实际查看每个镜头的关键帧、每个转场前后的连续帧、信息密集画面的全尺寸图，以及首帧和尾帧。检查字体回退、文字溢出、遮挡、对齐、安全区、空白帧、闪烁和动画跳变。发现问题后修正并重新检查。
7. **输出与交付**：按“输出格式”渲染最终文件，再从成片抽帧检查编码结果，并用 `ffprobe` 核对。把预览和最终视频原件作为附件发到这个聊天框；只有原件无法发送时才另做压缩副本，不覆盖原件。

### 一次工作里同时用到多种做法

- 选一种做法负责整体结构和最终输出，其他做法只负责其中一块。
- 按对话剪好的口播，中间要动画：动画用 HTML 或 React 来做。
- 剪辑已有素材时，叠加、字幕或模板可以用 React 合成。
- 从零做好的片子，最后要裁剪、转码、改画幅或调响度：用 FFmpeg。
- 已有素材剪好后，要加一段从零制作的片头或片尾：片头片尾做好后再拼回主片。
- 已有代码动效视频，需要另出一个原生 120fps 版本：用 `native-120fps-video-render/`。

## 素材提取

素材提取是从已有文件里取出后面要用的部分。原始素材只读，提取结果写到项目目录，不写进技能目录。

### 先查看素材

用 `ffprobe` 查看时长、分辨率、帧率、编码、是否有音轨，以及有几条音轨。

```bash
ffprobe -v error -show_format -show_streams <素材>
```

### 提取视频片段

- 按开始和结束时间截取一段，见上面的截取命令。
- 按剪辑决定清单批量截取。清单每行写开始时间、结束时间和片段名。
- 需要加快查看时，生成低清代理文件：

```bash
ffmpeg -i raw.mp4 -vf "scale=960:-2" -c:v libx264 -preset ultrafast -crf 28 proxy.mp4
```

- 查找镜头切换：

```bash
ffmpeg -i input.mp4 -vf "select='gt(scene,0.3)',showinfo" -vsync vfr -f null -
```

- 查找较长的静音，用来判断可以剪掉的空白：

```bash
ffmpeg -i input.mp4 -af silencedetect=noise=-30dB:d=2 -f null -
```

### 提取音频

从视频里提取音频，用于转写或单独处理声音：

```bash
ffmpeg -i raw.mp4 -vn -acodec pcm_s16le -ar 16000 audio.wav
```

有语音的素材，转写脚本会先提取单声道、16 kHz 的音频，再送去转写。一个文件有多条音轨时，确认用的是哪一条。同一份素材的转写结果保留下来，源文件没有变就不要重新转写。

### 提取画面

- 需要看某一时刻的画面时，导出静帧或审片截图，并直接查看图片。
- 需要看一段时间的画面和声音时，可以导出带画面条和波形的图，只在需要判断剪辑点时使用。
- 检查成片时，查看开头、结尾、中间，以及每个切点附近的画面。

### 提取文字和时间

- 转写得到逐词的文字和时间。
- 按短语整理后的转写带有每句的开始和结束时间，用来决定保留哪一段。
- 字幕内容应和语音一致，时间按输出后的时间线对齐。

### 从网页或已有画面取材

- 片子的题材是一个网页时，可以截取该网页的画面，作为视频里的真实素材。
- 展示产品界面、品牌标志或真实地点时，优先使用它们本身的画面，不要凭空重画已经存在的东西。

### 改画幅时的画面提取

横屏改竖屏或方形时，从原画面里取出需要的区域，再缩放到目标尺寸。不要直接把画面挤压变形。主体不在中间时，不要只用居中裁切。

```bash
# 16:9 改为 9:16
ffmpeg -i input.mp4 -vf "crop=ih*9/16:ih,scale=1080:1920" vertical.mp4

# 16:9 改为 1:1
ffmpeg -i input.mp4 -vf "crop=ih:ih,scale=1080:1080" square.mp4
```

## 输出格式

输出格式按用户要求或目标平台决定。用户没有指定时，按下面的默认值，并在交付时说明实际输出。

| 用途 | 画幅 | 分辨率 | 常见帧率 |
|---|---|---|---|
| 横屏视频，包括 YouTube | 16:9 | 1920×1080 | 30 fps；电影感画面可用 24 fps |
| 屏幕录制类横屏 | 16:9 | 1920×1080 | 30 fps |
| 竖屏社交视频，包括抖音、TikTok、Reels | 9:16 | 1080×1920 | 30 fps |
| 方形，包括 Instagram 动态 | 1:1 | 1080×1080 | 30 fps |
| X 上的横屏或方形 | 16:9 或 1:1 | 1280×720 或 720×720 | 按素材 |
| 4K 横屏 | 16:9 | 3840×2160 | 24 fps |

补充规则：

- 新做的视频默认 1920×1080、30 fps。
- 需要原生 120fps 成片时，按 `native-120fps-video-render/` 以 1920×1080、120 fps 逐帧渲染，使用 H.264、`yuv420p`、48kHz 双声道 AAC 和 `+faststart` 输出 MP4。
- 剪辑已有素材时，用户没有指定格式就尽量跟随原素材。
- 交付文件一般是 MP4。用户要求透明背景时，使用支持透明的格式，例如带透明通道的 WebM。
- 发到这个聊天框的是最终成片原件。压缩副本不是原件。只有原件无法作为附件发送时，才另做压缩副本，并且不覆盖原件。
- 预览可以是静帧、审片截图或低清预览视频。预览不是最终交付格式。
- 用户要求可继续编辑的时间线时，再导出给剪辑软件用的时间线文件。普通成片不需要这一步。
- 竖屏短片里，文字、字幕和主体避开平台界面遮挡的顶部、底部和右侧按钮区。竖屏字幕放在安全区内靠下的位置。
- 中文字幕要确认字体能正常显示，没有方框。
- 输出后用 `ffprobe` 实测时长、分辨率、帧率和是否有音轨，不凭估计。

音频输出：

- 切点没有爆音，人声清楚，音乐不压过人声。
- 需要统一响度时再做响度处理。
- 用下面的命令测整体响度和真峰值。无法试听时说明这一点，并报告测得的数值。

```bash
ffmpeg -i <输出> -af ebur128=peak=true -f null -
```

## 使用步骤

### 1. 弄清要做什么

按“先确定做成什么样”确认需求。

### 2. 决定制作方式

- 从零制作、以图形和动效为主，或点名 HTML / HyperFrames：用 HTML 视频。
- 短动效、短讲解、宣传短片或动态文字，并且做完要把成片原件发到这个聊天框：用短动效视频的做法。
- 点名 React / Remotion，或已有 Remotion 项目：用 React / Remotion。
- 已有素材，主要是裁剪、拼接、加字幕配乐、改画幅：用已有素材的剪辑做法。
- 已有素材，以说话为主，需要按内容取舍：用按对话剪辑的做法。
- 要做特别精致的视频，或要拆解参考视频、策划剧本和分镜：按“精致视频制作”中的表格选择，并按该部分的组合方法和检查步骤完成。
- 要制作、精修或重制真 60fps 粒子流体或细沙动效宣传片：用“精致视频制作”中的 `particle-fluid-60fps-video/` 做法。
- 要把代码驱动的 Canvas / WebGL / HTML 动效视频渲染为原生 120fps，或将 60fps 工程升级为原生 120fps：用“精致视频制作”中的 `native-120fps-video-render/` 做法。
- 已有 HTML 合成项目，继续用 HTML 视频的做法。已有 `edit/` 目录和 `project.md` 的剪辑项目，继续用按对话剪辑的做法。

### 3. 准备项目

在 `/workspace/<项目名>/` 新建项目，或进入已有项目。先看目录里已有什么，包括隐藏文件，不覆盖已有内容。把用户的素材复制进项目。

需要密钥时，从已保存的环境变量密钥读取。不要让用户把密钥贴进聊天，也不要把密钥写进聊天、日志或文件。

### 4. 提取素材并制作或剪辑

先查看素材，再按需要提取片段、音频、画面或转写。然后按选定的制作方式完成画面、剪辑、字幕和声音。

### 5. 出预览

渲染静帧、审片截图或低清预览，自己先看，有问题先修。把预览作为附件交给用户。这台电脑上的 localhost 地址不一定能被用户打开，不要把它当成预览交给用户。用户没有授权一次做完时，等用户看过预览并确认，再出最终文件。

### 6. 检查并按格式输出

按“输出格式”确认画幅、分辨率和帧率，渲染最终文件，再检查时长、画面、字幕和音频。发现问题就修改、重新渲染、再检查。

### 7. 交付

把最终视频原件作为附件发到这个聊天框。不要用预览、草稿或压缩副本代替原件。只有原件无法作为附件发送时，才另做一份压缩副本发到聊天框，并说明这是压缩副本，原件仍保留在项目里。需要时一并附上可继续编辑的项目文件、字幕文件或剪辑决定清单。说明做了什么、成片的时长、画幅、分辨率和格式，以及还需要用户决定的地方。

### 8. 发布

只有用户明确要求发布、上传到某个平台或部署时才做，并且只做用户要求的那一项。否则交付文件后就停下。

## 检查

- [ ] 已弄清是制作还是剪辑，以及用途、平台、时长、画幅、语言、字幕、声音和交付格式。
- [ ] 已按内容选定制作方式；同时用到多种做法时已说明分工。
- [ ] 项目在 `/workspace/<项目名>/` 下，原始素材没有被修改。
- [ ] 需要的片段、音频、画面或转写已经提取，并放在项目目录里。
- [ ] 使用转写前，已说明音频会上传到 ElevenLabs 并消耗额度。
- [ ] 没有让用户把密钥贴进聊天，也没有把密钥写进聊天、日志或文件。
- [ ] 预览已作为附件交给用户；需要确认的地方已等确认。
- [ ] 成片的时长、画幅、分辨率和帧率符合要求；抖音竖屏在用户或平台要求时为 1080×1920。
- [ ] 字幕正确、对齐、可读；音频没有爆音，响度已测量。
- [ ] 最终视频原件已作为附件发到这个聊天框，并说明了时长、画幅、分辨率、格式和待定事项。如果发出的是压缩副本，已说明原件仍保留。
- [ ] 没有在用户未要求时发布、上传或部署。
- [ ] 使用精致视频制作方式时，已逐镜头检查关键帧、转场、全尺寸细节、字体和音画同步，并在最终渲染前修正问题。
- [ ] 制作真 60fps 粒子流体宣传视频时，已检查全片时间轴、所有转场节点和片尾消散三类拼图，并用 `ffprobe` 核对帧率、像素格式和音画时长。
- [ ] 制作原生 120fps 视频时，已检查 1920×1080、两种帧率字段均为 `120/1`、帧数与音频规格、`faststart`，并完成逐帧差异、冻结帧和视觉拼图检查。
