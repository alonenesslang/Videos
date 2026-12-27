---
name: remotion-studio
description: Preview and edit your video
version: 4.0.551
---

When creating or editing a video, render representative stills with `npx remotion still <composition-id> <preview.png> --frame=<number>` and inspect them with Read. Send preview images or a short preview video to the user.

If an interactive Studio session is useful, start it in the background from the project directory:

```bash
npx remotion studio --no-open
```

This starts a long-running process and prints the server URL. If the server is already running, it prints the existing URL. A specific composition is at `http://localhost:<port>/[composition-id]`. The box's localhost address is not the user's computer, so do not present that URL as a user-accessible preview. Do not expose the server publicly. Stop the server when you are done. The Studio supports WebMCP tools.

## Timeline markers

To add or inspect markers or work through comments on the timeline, read [Timeline markers](markers.md).

## Useful flags

| Argument          | Purpose                                                                                       |
| ----------------- | --------------------------------------------------------------------------------------------- |
| `--log=<level>`   | Set `error`, `warn`, `info` (default), or `verbose` logging.                                  |
| `--port=<number>` | Request a Studio server port; otherwise Remotion finds a free port.                           |
| `--force-new`     | Start another Studio instance even when one is already running for the same project and port. |
