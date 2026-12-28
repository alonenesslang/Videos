# Videos

![Videos 封面](assets/videos-cover.png)

这里收录一个视频技能 Videos。它用于制作视频、剪辑视频、提取素材、按要求的格式输出成片，并在制作完成后把视频原件作为附件发到聊天框。这个统一的技能包含 13 个组成部分，除了 HTML 视频、Remotion 视频和素材剪辑，还可以制作精致的电影感产品宣传片、真实软件组件演示、动态排版和手绘水彩动画，制作真 60fps 粒子流体与细沙动效宣传片，以及拆解参考视频、策划剧本和分镜。这个技能的详细说明在 [`skills/Videos/SKILL.md`](skills/Videos/SKILL.md) 里。

| 文件夹 | 技能 |
|---|---|
| [`skills/Videos`](skills/Videos/SKILL.md) | Videos |

## 组成部分

以下 13 个部分都属于同一个 Videos 技能，使用时从 [`skills/Videos/SKILL.md`](skills/Videos/SKILL.md) 开始。

| 部分 | 用途 |
|---|---|
| [hyperframes](skills/Videos/hyperframes/) | 用 HTML、CSS 和动画时间线制作视频 |
| [remotion-best-practices](skills/Videos/remotion-best-practices/) | 用 React / Remotion 制作和渲染视频 |
| [video-editing](skills/Videos/video-editing/) | 剪辑、拼接已有素材和改变画幅 |
| [video-use](skills/Videos/video-use/) | 按对话剪辑口播、访谈等有语音的素材 |
| [motion-video](skills/Videos/motion-video/) | 制作短动效视频，并把成片原件发到聊天框 |
| [video-shotcraft](skills/Videos/video-shotcraft/) | 用真实页面和镜头配方制作电影感产品宣传片 |
| [claude-remotion-skill](skills/Videos/claude-remotion-skill/) | 制作精致的 Remotion 动态图形、文字动画和片头 |
| [gpt-code-video-skills](skills/Videos/gpt-code-video-skills/) | 拆解参考视频、复刻视频和制作纯代码动画 |
| [guizang-product-video](skills/Videos/guizang-product-video/) | 用真实软件组件制作产品宣传片和版本更新片 |
| [kinetic-reel](skills/Videos/kinetic-reel/) | 制作动态排版与 WebGL 短片 |
| [painted-animation](skills/Videos/painted-animation/) | 制作手绘水彩与墨线动画 |
| [muse-video-skill](skills/Videos/muse-video-skill/) | 策划剧本、分镜、美术方向和视频提示词 |
| [particle-fluid-60fps-video](skills/Videos/particle-fluid-60fps-video/) | 制作真 60fps 粒子流体与细沙动效宣传片 |

## 图片

封面概括这个技能的三部分：视频制作、素材提取、输出格式。

![剪辑时间线示意](assets/timeline-view.svg)

上图是剪辑时查看画面、说话人和声音的时间线示意，用来判断可以剪掉的停顿。

![按对话剪辑的操作界面](assets/video-use-banner.png)

上图是按对话剪辑有语音素材时的操作界面。

## 来源

Videos 由下面 13 个已经适配好的技能组合而成。

| 部分 | 来源 | 位置 | 提交 | 许可证 |
|---|---|---|---|---|
| HTML 视频 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | `skills/hyperframes` | `be9beef10b0783b0363ad36a9290c1f4cc3f8f56` | Apache-2.0，见 [`hyperframes/LICENSE`](skills/Videos/hyperframes/LICENSE) |
| React / Remotion 视频 | [remotion-dev/skills](https://github.com/remotion-dev/skills) | `skills/remotion-best-practices` | `2d814248b8204fd4ee081ec67a8d334f020a3b88` | 这份副本里没有单独的许可证文件。Remotion 的使用许可说明见 [`remotion-license/REFERENCE.md`](skills/Videos/remotion-best-practices/remotion-license/REFERENCE.md) |
| 已有素材剪辑 | [affaan-m/ecc](https://github.com/affaan-m/ecc) | `skills/video-editing` | `88e768f5966094ce7ee163d205ce61c0a566ae31` | MIT，见 [`video-editing/LICENSE`](skills/Videos/video-editing/LICENSE) |
| 按对话剪辑 | [browser-use/video-use](https://github.com/browser-use/video-use) | 仓库根目录 | `43cfc566833548093455c9d4a46bd69913b7e552` | MIT，见 [`video-use/LICENSE`](skills/Videos/video-use/LICENSE) |
| 短动效视频，以及把成片发到聊天框 | [imamjabar/SuperBot](https://github.com/imamjabar/SuperBot) | `skills/motion-video` | `51f5a5bf2f43ac2c8ad11b77e1a9af41f8e61859` | Apache-2.0 |
| 电影感产品宣传片 | [Vincentwei1021/video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) | 仓库根目录 | `ab34074c46f78e9bce3ea8455203d5c684f136eb` | Apache-2.0，见 [`video-shotcraft/LICENSE`](skills/Videos/video-shotcraft/LICENSE) |
| 精致 Remotion 动态图形 | [haidrrrry/claude-remotion-skill](https://github.com/haidrrrry/claude-remotion-skill) | `remotion-motion-graphics` | `bab811d1201896180fc5bca154c359434ef54c5e` | MIT，见 [`claude-remotion-skill/LICENSE`](skills/Videos/claude-remotion-skill/LICENSE) |
| 参考视频拆解与纯代码动画 | [zhenbai123/GPT-code-video-skills](https://github.com/zhenbai123/GPT-code-video-skills) | 仓库根目录 | `331dd75893ce270b69644ecb4a168f0c9a65aaa9` | MIT，见 [`gpt-code-video-skills/LICENSE`](skills/Videos/gpt-code-video-skills/LICENSE) |
| 真实软件组件产品视频 | [op7418/guizang-product-video-skill](https://github.com/op7418/guizang-product-video-skill) | 仓库根目录 | `18842e0f49a9eb2b8c00cc065ec37b314e235aaa` | AGPL-3.0，见 [`guizang-product-video/LICENSE`](skills/Videos/guizang-product-video/LICENSE)；CodePilot 默认样式为 BUSL-1.1，见 [`guizang-product-video/assets/fallback/LICENSE.CodePilot`](skills/Videos/guizang-product-video/assets/fallback/LICENSE.CodePilot) |
| 动态排版短片 | [tuzhechen2005/opus-video-skills](https://github.com/tuzhechen2005/opus-video-skills) | `skills/kinetic-reel` | `dafed5bd55eb8bca01baeff2b059cab2446cf042` | MIT，见 [`kinetic-reel/LICENSE`](skills/Videos/kinetic-reel/LICENSE) |
| 手绘水彩动画 | [tuzhechen2005/opus-video-skills](https://github.com/tuzhechen2005/opus-video-skills) | `skills/painted-animation` | `dafed5bd55eb8bca01baeff2b059cab2446cf042` | MIT，见 [`painted-animation/LICENSE`](skills/Videos/painted-animation/LICENSE) |
| 前期策划与分镜 | [LuoJiangYong/muse-video-skill](https://github.com/LuoJiangYong/muse-video-skill) | 仓库根目录 | `17f4b713cd2b94fd0bd1b5594bfe98dbfee704bd` | MIT，见 [`muse-video-skill/LICENSE`](skills/Videos/muse-video-skill/LICENSE) |
| particle-fluid-60fps-video | 自研实战沉淀 — 60fps 粒子流体/细沙动效宣传片制作与 QA 指南 | `skills/Videos/particle-fluid-60fps-video` | — | — |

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
        ├── motion-video/
        ├── video-shotcraft/
        ├── claude-remotion-skill/
        ├── gpt-code-video-skills/
        ├── guizang-product-video/
        ├── kinetic-reel/
        ├── painted-animation/
        ├── muse-video-skill/
        └── particle-fluid-60fps-video/
```
