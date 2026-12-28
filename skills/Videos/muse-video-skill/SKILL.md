---
name: muse-video-skill
description: "When the user asks to 策划/构思/设计/写脚本/画分镜 for a video project — e.g. '帮我策划一个广告创意' '这个产品演示视频怎么拍' '帮我写科幻短片的分镜脚本' '给我这个品牌TVC的美术方向'。Not for actual video rendering/compositing or AI image/video generation. 适用于广告、产品演示、品牌片头和科幻短片的导演、编剧、美术、摄影、特效与声音前期策划。"
version: 0.38.0
author: Hermes Agent + 钱多多
license: MIT
platforms: [linux, macos, windows]
metadata:
  hermes:
    tags: [video, creative, pre-production, storyboard, script, art-direction, filmmaking]
    related_skills: [hyperframes, comfyui, infographic-carousel]
---

# Muse Video — AI 视频前期策划引擎

## Grok Bot 适配

以下规则优先于本文及配套文档中与之冲突的平台说明。原有的视觉设计、镜头配方、动画、声音设计和细节打磨要求全部保留，制作时要做到画面精致、细节完善。

- **工作目录**：每个视频项目使用 `/workspace/<项目名>/`，素材、依赖、缓存、预览和成片都放在这里；不要把工作项目放在 `/tmp` 或用户主目录。先创建项目目录并从该目录运行命令。
- **技能文件**：本部分是统一技能 Videos 的一部分，先读 Videos 主说明。本部分目录是 `skills/Videos/muse-video-skill/`，相对于 Videos 仓库根目录；运行命令时用 `<VIDEOS_DIR>/muse-video-skill/`，其中 `<VIDEOS_DIR>` 是 Videos 主说明 `SKILL.md` 所在目录的绝对路径。本文中的相对路径相对于本部分目录；配套文档内的相对链接相对于该文档。需要修改的模板先复制到项目目录，不要改动或向 Videos 技能目录写入产物。
- **密钥**：外部 API 密钥只从 Vault 中以 `env_secret` 保存并注入的环境变量读取。缺少时通过安全的 Vault 表单配置；不要让用户在聊天中粘贴密钥，不要创建或写入 `.env` 文件，也不要在日志、代码或交付物中输出密钥。
- **最终渲染前检查**：必须实际查看每个镜头的关键帧、转场前后帧和信息密集画面的全尺寸截图，检查文字溢出、字体回退、遮挡、对齐、安全区、首尾帧、动画跳变、画面连续性和音画同步。发现问题就修正并重新检查，通过后才做最终渲染；渲染后再抽帧并用 `ffprobe` 核对成片。
- **交付**：把预览图或预览片段，以及最终制作完成的**原始视频文件**作为附件发送到当前聊天。先尝试发送原件；只有原件无法作为附件发送时，才另存一份压缩副本发送，绝不覆盖原始文件。不要只给用户本机路径或 localhost 地址。
- **对外发布**：除非用户明确要求，否则不向外部平台发布、上传或部署视频和素材。

- **本技能启动**：把项目状态保存为 `/workspace/<项目名>/project-state.json`，将 `model_compilation.project_root` 设为该目录；`file_registry` 中的本地路径使用相对项目根目录的路径（如 `frames/storyboard_p1.png`）。脚本使用本技能目录下的绝对路径调用，Python 命令使用 `python3`。
- **工具映射**：原文中的 `image_gen`、Antigravity 等生图或生成工具，改为 Grok Bot 当前可用的图像、视频生成能力；没有可用能力时交付完整策划包。本技能默认只做前期策划，不自动执行付费生成。
- **运行环境**：主要使用 Python 标准库；部分校验需要 PyYAML 和 jsonschema，导出表格可使用已安装的 openpyxl。可选下游生成需要相应服务的 Vault `env_secret`，例如 `MUSE_API_KEY`、`ARK_API_KEY`、`GEMINI_API_KEY`、`DASHSCOPE_API_KEY`、`KLING_API_KEY`、`SAND_API_KEY` 或 `MINIMAX_API_KEY`。
- **策划交付**：若用户只要策划，交付前检查分镜、角色一致性、镜头连续性和提示词，并把分镜预览及交接包作为聊天附件发送；若后续生成了视频，仍按视频交付规则执行。

> **定位**：产出 Creative Package（剧本 + 分镜 + 美术 + 提示词 + 编译交接包），由用户导入下游工具制作。
> **不做**：实际视频渲染、自动联网扣费执行。宪法原则与数据流见 `CONSTITUTION.md`。

## 路由决策树

```
用户请求视频相关创作
        │
        ├─ "帮我剪辑/加特效/加字幕" → 非本 Skill（可路由 HyperFrames，否则仅出分镜参考）
        ├─ "直接生成一个视频/图片" → 非本 Skill（视觉阶段可按需调用已配置 image_gen）
        └─ "帮我策划/设计/构思一个视频" → ✅ 激活本 Skill
                │
                ├─ 提供了参考视频？→ 触发 Phase 1 拉片拆解（references/pipelines/default.md）
                ├─ 提到具体案例/风格？→ 查 references/cases/INDEX.md → 按需加载案例文件
                ├─ 检测场景类型：
                │   studio-ad:      "广告/棚拍/TVC/品牌片"
                │   logo-animation: "LOGO/片头/品牌演绎/动画"
                │   product-demo:   "产品/演示/功能介绍/开箱"
                │   sci-fi:         "科幻/Cyberpunk/未来/赛博"
                │   custom:         无匹配 → 通用流程（新增见 references/scenes/_TEMPLATE.md）
                └─ 检测复杂度：1-2 场景无角色/催快 → fast-track；多场景/深度策划 → default
```

## 管线激活

### Default Pipeline（8+1 阶段，详见 `references/pipelines/default.md`）
1. **需求沟通**（Director）→ 比例/用途/场景/约束
2. **内容梳理**（Writer + Director）→ 故事、场景、角色设定
3. **视觉开发**（Art Director）→ 色调（含 `visual_cause`）、风格、场景构图
3.5 **风格定样**（条件性）→ 选生图模型（`references/image-gen-routing.md`）→ moodboard/资产确认
4. **脚本**（Writer → DP → Director）→ 对白、动作、镜头语言、时长
5. **声音方向**（Sound Designer）→ 配乐/音效/旁白与音频路线（`references/audio-gen-routing.md`）
6. **分镜**（Storyboard + VFX）→ 6/9 宫格分镜、询问生图与参考（`references/free-image-sources.md`），登记 `file_registry`
7. **组装+调优**（Director）→ `prompt_assembler.py` + HTML 分镜最终确认门禁
7.5 **模型编译**（Model Compiler）→ `references/model-compiler.md`（IR × `compilers/` × `channels/` × `providers/`），`validate_compilation.py` 干跑后导出控制台与交接包
8 **下游引导**（预留）→ 工具与通道引导（不执行）

**纪律**：每阶段 Director 审核 ≤2 轮；角色按需加载 `references/roles/<name>.md`。**Fast-Track**（`references/pipelines/fast-track.md`）合并 2+3+4，仅适用简单需求。

## 导出、校验与索引

- `scripts/export_html.py` · `scripts/export_handoff.py` · `scripts/export_xlsx.py`
- 下游对接 → `references/downstream-integration.md`（可选执行器 `adapters/` 仅由用户手动调用）
- 索引校验 → `scripts/build_index.py --check --deps` ｜ 交付自检 → `references/meta/verification-checklist.md`
