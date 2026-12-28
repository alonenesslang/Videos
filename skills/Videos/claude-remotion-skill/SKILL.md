---
name: claude-remotion-skill
description: "使用 Remotion 制作和编辑精致的动态图形视频，包括片头片尾、Logo 动画、宣传片、Reels/Shorts、文字动画、字幕和 B-roll 合成。当用户希望改善视频质感、制作或修改 Remotion 动效，或指定使用 claude-remotion-skill 时使用。"
---

# Remotion Motion Graphics

## Grok Bot 适配

以下规则优先于本文及配套文档中与之冲突的平台说明。原有的视觉设计、镜头配方、动画、声音设计和细节打磨要求全部保留，制作时要做到画面精致、细节完善。

- **工作目录**：每个视频项目使用 `/workspace/<项目名>/`，素材、依赖、缓存、预览和成片都放在这里；不要把工作项目放在 `/tmp` 或用户主目录。先创建项目目录并从该目录运行命令。
- **技能文件**：本部分是统一技能 Videos 的一部分，先读 Videos 主说明。本部分目录是 `skills/Videos/claude-remotion-skill/`，相对于 Videos 仓库根目录；运行命令时用 `<VIDEOS_DIR>/claude-remotion-skill/`，其中 `<VIDEOS_DIR>` 是 Videos 主说明 `SKILL.md` 所在目录的绝对路径。本文中的相对路径相对于本部分目录；配套文档内的相对链接相对于该文档。需要修改的模板先复制到项目目录，不要改动或向 Videos 技能目录写入产物。
- **密钥**：外部 API 密钥只从 Vault 中以 `env_secret` 保存并注入的环境变量读取。缺少时通过安全的 Vault 表单配置；不要让用户在聊天中粘贴密钥，不要创建或写入 `.env` 文件，也不要在日志、代码或交付物中输出密钥。
- **最终渲染前检查**：必须实际查看每个镜头的关键帧、转场前后帧和信息密集画面的全尺寸截图，检查文字溢出、字体回退、遮挡、对齐、安全区、首尾帧、动画跳变、画面连续性和音画同步。发现问题就修正并重新检查，通过后才做最终渲染；渲染后再抽帧并用 `ffprobe` 核对成片。
- **交付**：把预览图或预览片段，以及最终制作完成的**原始视频文件**作为附件发送到当前聊天。先尝试发送原件；只有原件无法作为附件发送时，才另存一份压缩副本发送，绝不覆盖原始文件。不要只给用户本机路径或 localhost 地址。
- **对外发布**：除非用户明确要求，否则不向外部平台发布、上传或部署视频和素材。

- **本技能启动**：在 `/workspace/<项目名>/` 新建 Remotion 工程并安装依赖；需要参考完整工程时，把 `examples/` 复制到该目录。`references/motion-patterns.md`、`references/design-rules.md` 和 `assets/theme.ts` 均随本技能提供。
- **运行环境**：在项目内安装 Remotion、React 等依赖。浏览器自动下载失败时使用 `--browser-executable=/usr/bin/google-chrome`。无需外部 API 密钥。

Remotion renders React components frame-by-frame into video. Code quality is not the
bottleneck — **motion design craft is**. Untrained generation produces linear easing,
opacity-only fades, simultaneous entrances, flat colors, and no texture. That is the
"generic AI video" look. This skill exists to prevent it.

## Non-negotiable rules (apply to EVERY composition)

1. **NEVER use linear interpolation.** Every `interpolate()` gets an easing curve;
   every entrance prefers `spring()`. Always `extrapolateLeft/Right: "clamp"`.
2. **Entrances animate 2–3 properties together** (opacity + translateY + scale).
   A lone fade is forbidden.
3. **Stagger everything.** Lists, words, rays, cards: 3–6 frame offsets. Nothing
   enters simultaneously.
4. **Exits exist and are faster than entrances** (~10 frames vs ~20).
5. **Five-layer stack in every scene**, bottom to top: background mesh → assets →
   graphics/type → color grade → grain + vignette. Never a flat solid background.
6. **Every still image gets Ken Burns** (slow scale 1→1.08 + pan). Every video asset
   uses `<OffthreadVideo>`, never `<Video>`.
7. **Idle elements breathe**: anything on screen >2s gets sin-wave micro-motion.
8. **All timing derives from `fps`** via `useVideoConfig()`. No magic frame numbers.
9. **One theme object** at the top of the project (colors, easings, spring presets,
   fonts). Never inline a hex color or easing in a component.
10. **Render, extract frames, LOOK at them, fix, re-render.** Never deliver an
    unverified render. This loop is mandatory — see Verification below.

## Workflow

### Step 1 — Scope
Determine: duration, fps (30 default; 60 only for heavy fast motion), dimensions
(1080×1920 Reels/Shorts, 1920×1080 landscape), what assets exist (images, footage,
audio, logos), and whether this is a new composition or an edit to an existing project.
If editing an existing project: read `src/` fully first, find the theme (or create one),
and refactor violations of the rules above before adding features.

### Step 2 — Setup
New project:
```bash
mkdir -p /workspace/<项目名>
cd /workspace/<项目名>
npm install remotion @remotion/cli react react-dom
# optional: @remotion/transitions @remotion/motion-blur @remotion/google-fonts
```
Copy `<VIDEOS_DIR>/claude-remotion-skill/assets/theme.ts` into `src/theme.ts` and adjust the palette to
the user's brand. Structure: `src/index.ts` (registerRoot) → `src/Root.tsx`
(Composition, duration/fps/size) → `src/scenes/*.tsx` → `src/components/*.tsx`.
User assets go in `public/`, loaded via `staticFile()`.

### Step 3 — Build
Read `references/motion-patterns.md` for the reusable component implementations
(BgMesh, Grade, Grain, Vignette, KenBurns, WordReveal, Stagger, Counter, Spark,
transitions, parallax). Compose scenes from those patterns. For pacing, rhythm,
typography, color palettes, and sound design rules, read
`references/design-rules.md`.

Scene rhythm: HIT → hold (15–20 still frames) → build → HIT. Something must move
in the first 15 frames. Never >90 frames without a new visual element.

### Step 4 — Render
```bash
npx remotion render src/index.ts <CompId> out/video.mp4 --codec h264 --crf 17
```
Remotion needs a Chromium binary. If its auto-download fails (sandboxes, offline CI),
find one and pass it explicitly:
```bash
which chromium chromium-browser google-chrome 2>/dev/null
ls /opt/pw-browsers 2>/dev/null   # Playwright installs live here
npx remotion render ... --browser-executable=<path>
```
If full Chrome errors with "Old Headless mode has been removed", use a
`headless_shell` binary instead (Playwright ships one as
`chromium_headless_shell-*/chrome-linux/headless_shell`).

### Step 5 — VERIFY (mandatory, never skip)
Extract frames at key moments and visually inspect each one. The portable
method — works on machines with no system ffmpeg, renders the exact frame:
```bash
for f in 15 45 90 150; do
  npx remotion still src/index.ts <CompId> out/check_$f.png --frame $f --overwrite
done
```
If system ffmpeg IS available, extracting from the finished mp4 also verifies
the encode itself (`-ss` seeking is more portable than `select=` filters, whose
quoting breaks in some shells and in Remotion's bundled ffmpeg):
```bash
ffmpeg -v error -ss 1.5 -i out/video.mp4 -frames:v 1 check_1.png
```
Look for, and fix, in order of frequency:
- **Spacing bugs**: `gap`/`margin` in `em` resolves against the PARENT font-size
  (often 16px), not the text size — use px values in flex containers around big type.
- Text overflowing or touching frame edges (keep critical content in middle 75%
  vertically for 9:16 — platform UI covers top/bottom).
- Elements visible before their entrance or after their exit (missing clamp).
- Color/contrast failures: hero color on >1 element per frame, dim text unreadable
  over the grade.
- Layer order mistakes (grain/vignette must be on top, grade above content).
Fix → re-render → re-extract → re-inspect. Only deliver after a clean pass.
Then run the final checklist at the bottom of `references/design-rules.md`.

### Editing the user's existing footage
To enhance an existing mp4 (captions, grade, intro/outro) rather than build from
scratch: put the file in `public/`, render it as the asset layer with
`<OffthreadVideo src={staticFile("clip.mp4")} />`, set composition duration from the
clip length, and stack graphics/grade/grain above it. Get the clip's duration and fps
with `ffprobe` before setting up the composition. For word-synced captions over
speech, see the captions section of `references/motion-patterns.md`.

## Reference files
- `references/motion-patterns.md` — copy-paste component library: backgrounds,
  grade/grain/vignette, Ken Burns, text reveals, counters, transitions, parallax,
  audio sync, captions. Read before writing components.
- `references/design-rules.md` — palettes, typography rules, scene architecture,
  sound design, pre-delivery checklist. Read before designing scenes and before
  final delivery.
- `assets/theme.ts` — the theme template to copy into every project.

## Common failure modes to actively avoid
- **Emoji as icons.** Emoji render as full-color platform glyphs (green ✳️,
  blue 🌐) that ignore your palette and silently break the one-hero-color rule,
  and they sit on whatever background you gave them (orange mascot on orange
  tile = invisible). Draw glyphs with CSS/SVG in theme colors, or verify every
  emoji against the extracted frames.
- **No SFX assets is not a reason to ship silent.** Synthesize a minimal kit as
  16-bit WAVs from a Node script (noise-burst whoosh, pitch-drop pop, sine-thump
  kick/bass, detuned-sine pad) into `public/sfx/` — see `<VIDEOS_DIR>/claude-remotion-skill/examples/scripts/`;
  copy the examples into the working project before running them. Zero downloads, fully deterministic.
- Generating one giant component instead of themed, reusable pieces.
- `durationInFrames` mismatch between Composition and scene content (dead air).
- Forgetting `--overwrite` on re-renders, then inspecting the stale file.
- Fonts: never rely on system defaults for hero text; load a display font via
  `@remotion/google-fonts` or `@font-face` + `staticFile`.
- Trying to "describe" the result to the user instead of rendering and verifying it.
