# Videos

![Videos 封面](assets/videos-cover.png)

这里收录一个视频技能 Videos。它用于制作视频、剪辑视频、提取素材、按要求的格式输出成片，并在制作完成后把视频原件作为附件发到聊天框。这个技能的详细说明在 [`skills/Videos/SKILL.md`](skills/Videos/SKILL.md) 里。

| 文件夹 | 技能 |
|---|---|
| [`skills/Videos`](skills/Videos/SKILL.md) | Videos |

## 图片

封面概括这个技能的三部分：视频制作、素材提取、输出格式。

![剪辑时间线示意](assets/timeline-view.svg)

上图是剪辑时查看画面、说话人和声音的时间线示意，用来判断可以剪掉的停顿。

![按对话剪辑的操作界面](assets/video-use-banner.png)

上图是按对话剪辑有语音素材时的操作界面。

## 来源

Videos 由下面这些已经适配好的技能组合而成。

| 部分 | 来源 | 位置 | 提交 | 许可证 |
|---|---|---|---|---|
| HTML 视频 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | `skills/hyperframes` | `be9beef10b0783b0363ad36a9290c1f4cc3f8f56` | Apache-2.0，见 [`hyperframes/LICENSE`](skills/Videos/hyperframes/LICENSE) |
| React / Remotion 视频 | [remotion-dev/skills](https://github.com/remotion-dev/skills) | `skills/remotion-best-practices` | `2d814248b8204fd4ee081ec67a8d334f020a3b88` | 这份副本里没有单独的许可证文件。Remotion 的使用许可说明见 [`remotion-license/REFERENCE.md`](skills/Videos/remotion-best-practices/remotion-license/REFERENCE.md) |
| 已有素材剪辑 | [affaan-m/ecc](https://github.com/affaan-m/ecc) | `skills/video-editing` | `88e768f5966094ce7ee163d205ce61c0a566ae31` | MIT，见 [`video-editing/LICENSE`](skills/Videos/video-editing/LICENSE) |
| 按对话剪辑 | [browser-use/video-use](https://github.com/browser-use/video-use) | 仓库根目录 | `43cfc566833548093455c9d4a46bd69913b7e552` | MIT，见 [`video-use/LICENSE`](skills/Videos/video-use/LICENSE) |
| 短动效视频，以及把成片发到聊天框 | [imamjabar/SuperBot](https://github.com/imamjabar/SuperBot) | `skills/motion-video` | `51f5a5bf2f43ac2c8ad11b77e1a9af41f8e61859` | Apache-2.0 |

时间线示意图和操作界面图来自 video-use 目录里的 `static/timeline-view.svg` 和 `static/video-use-banner.png`。封面是为这个页面做的。

## 目录结构

```
Videos/
├── README.md
├── assets/
│   ├── videos-cover.png
│   ├── timeline-view.svg
│   └── video-use-banner.png
└── skills/
    └── Videos/
        ├── SKILL.md
        ├── hyperframes/
        ├── remotion-best-practices/
        ├── video-editing/
        ├── video-use/
        └── motion-video/
```
