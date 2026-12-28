---
name: Videos
description: >-
  制作、剪辑、修改或渲染视频时使用。Videos 是一个视频技能，覆盖从零制作视频、短动效视频、剪辑已有素材、按对话剪辑有语音的素材、提取片段和音频等素材、按平台输出成片，以及把制作完成的视频原件作为附件发到这个聊天框。适用于发布片、讲解片、竖屏短片、字幕、叠加层、口播和访谈精剪，以及精致的电影感产品宣传片、动态排版、手绘动画、参考视频拆解和前期分镜策划。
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

读这些文件时，从 `skills/Videos/` 出发。文件里如果写了 `/home/box/agent-data/workflows/<名称>/`，在这里改用 `skills/Videos/<名称>/`。不要为了改路径去改配套文件。

## 什么时候用

- 要做一条新视频：发布片、宣传片、讲解片、教程、音乐视频、数据图表动画、片头片尾、标题卡、字幕、叠加层、竖屏短片。
- 要剪已有素材：裁剪、拼接、把长录屏整理成短片、做 vlog 或演示视频、加字幕、配乐、配音、叠加文字、改画幅。
- 要按对话剪辑有语音的素材：访谈、口播、教程讲解、旅行或活动记录，需要按说话内容取舍、去掉口误和停顿、调色或加字幕。
- 要从素材里提取片段、音频、画面、字幕时间或网页上的画面。
- 要把成片输出成某个平台的格式，例如抖音竖屏、横屏或方形。
- 点名了 HyperFrames、Remotion、FFmpeg 或 video-use，或者给了一个已有的 HTML / Remotion 视频项目要继续改。
- 要做特别精致、细节完善的视频：电影感产品宣传片、真实软件演示、动态排版、手绘动画，或需要先拆解参考视频、策划剧本和分镜。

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

用户要求画面特别精致、细节处理完善时，使用下面七种做法之一。它们都是 Videos 的一部分。用户点名了其中一种时，按用户的选择来；没有点名时，按内容、素材和想要的视觉风格选择。选定后完整阅读对应的说明，再按需打开其中的镜头配方、风格指南和模板。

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

#### 组合使用，做出精致且细节完整的视频

选一种做法负责整片的主时间线和最终输出，其他做法提供策划、素材、局部镜头或细节规范。不要把互相冲突的动画规则同时套在同一个镜头上。

- **电影感产品宣传片**：需要深入策划时，先用 `muse-video-skill/` 写故事和分镜；用 `video-shotcraft/` 负责整片和产品镜头；片头、数据卡或字幕可用 `claude-remotion-skill/` 的文字和分层手法。两者都用 Remotion，可以在同一个项目里组合，但要统一主题、帧率和依赖版本。
- **真实软件演示**：用 `guizang-product-video/` 接入真实组件并负责整片；需要抽象开场或结尾时，用 `video-shotcraft/` 或 `kinetic-reel/` 单独渲染片段，再拼接到主片。
- **复刻参考视频**：先用 `gpt-code-video-skills/` 拆解镜头、节奏、转场和声音，再按目标风格选择制作方式；完成后把新片和参考片的对应画面放在一起比较。
- **手绘动画或动态排版**：分别以 `painted-animation/` 和 `kinetic-reel/` 为主。保留各自的视觉规则，例如手绘动画默认不放文字，动态排版以文字为主角。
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
