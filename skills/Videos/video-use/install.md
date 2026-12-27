---
name: video-use-install
description: Prepare the video-use skill for Grok Bot on its shared Linux box.
---

# video-use setup for Grok Bot

Use this file only when preparing or repairing the runtime. For daily editing, read `SKILL.md` and the scripts in `helpers/`.

## 1. Locate the skill

The skill is installed in Grok Bot's shared library, normally `/home/box/agent-data/workflows/video-use/`. Keep the whole directory together because the helpers sit next to `SKILL.md`. Do not clone another copy or register symlinks in other agents' directories.

```bash
SKILL_DIR=/home/box/agent-data/workflows/video-use
PROJECT=/workspace/my-video-project
mkdir -p "$PROJECT"
cd "$PROJECT"
```

Replace `PROJECT` with the actual working project.

## 2. Install Python dependencies

Create a virtual environment in the working project, not in the shared skill library:

```bash
uv venv "$PROJECT/.venv"
uv pip install --python "$PROJECT/.venv/bin/python" requests librosa matplotlib pillow numpy
```

Optional Manim support: add `manim` to the same environment only when needed.

## 3. Check ffmpeg

`ffmpeg` and `ffprobe` are already installed on the box (FFmpeg 7.1). Recheck with `command -v ffmpeg ffprobe`. On Debian, if they are missing, tell the user and install the `ffmpeg` package only with the user's agreement.

`yt-dlp` is optional and is needed only when the user asks to download a source from a URL. Install it on first use:

```bash
uv pip install --python "$PROJECT/.venv/bin/python" yt-dlp
```

## 4. ElevenLabs API key

Scribe (ElevenLabs) performs transcription with word-level timestamps, speaker diarization, and audio-event tagging. It uploads the extracted audio to `https://api.elevenlabs.io/v1/speech-to-text` and consumes ElevenLabs credits.

1. Check whether the variable is set without printing its value:

   ```bash
   [ -n "$ELEVENLABS_API_KEY" ] && echo set || echo missing
   ```

2. If it is missing, load the `vault` skill and check Vault. Ask the user to save `ELEVENLABS_API_KEY` through the secure Vault form as an `env_secret`. The user can create a key at https://elevenlabs.io/app/settings/api-keys; a key restricted to speech-to-text is preferable.
3. Never ask the user to paste the key into chat. Never print it, write it to `.env`, or commit it. The adapted transcription helpers read only the environment variable.

A separate verification call is not required. The original upstream check used `https://api.elevenlabs.io/v1/user`, which can fail for a restricted key that still has speech-to-text permission.

## 5. Verify

```bash
"$PROJECT/.venv/bin/python" "$SKILL_DIR/helpers/timeline_view.py" --help >/dev/null && echo "helpers OK"
ffprobe -version | head -1
```

Never run transcription as part of install verification unless the user explicitly asks, because Scribe costs real money.

## 6. Hand off

Tell the user the working project location and that all outputs land in `<videos_dir>/edit/`. The skill directory stays clean.

## Keeping the skill current

Update the shared skill only when the user asks. Fetch the upstream repository separately, review the changes, and reapply the Grok Bot adaptations.

## Additional notes

- `ffmpeg` from static builds works fine. Any modern (≥ 4.x) build is enough.
- Node.js/npm are only needed for HyperFrames or Remotion slots. HyperFrames currently requires Node.js 22+.
- HyperFrames, Remotion, and Manim are optional animation engines. Don't install or prefer one globally during setup; pick the engine per animation slot in `SKILL.md`. HyperFrames can run through `npx --yes hyperframes ...` in the slot directory. Remotion can be scaffolded with `npx create-video@latest` or installed inside the slot before rendering.
