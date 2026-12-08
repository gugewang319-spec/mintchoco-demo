# 薄荷巧克力原型 · 开发入口

这是 PPST（茶茶自托管的私人 AI 陪伴网关）的**手机端交互原型**。原型只管「长什么样、怎么点、怎么动」，里面全是演示数据，不连任何后端。真实功能以 PPST 仓库为准。

茶茶的通用规则（说话方式、写文档的要求、不准用的词）以 PPST 仓库的 `AGENTS.md` 第 01、02 节为准，这里不重复。下面是本仓库自己的规则。

## 01 茶茶的规矩

- 只用中文，回复要短，一次只问一个问题。
- 只改她指明的那一处。她嫌乱时，先把现有东西排整齐，结构不动。
- 没做完别说做完了。给她看之前，先在 358×622 和 412×715 两个尺寸截图自查（裁字、溢出、压字、缺字），用 `tools/check.py`。
- 她说某页丑、空、割裂时：先用一两句话说问题在哪，找真实的参考作品（写出作品名，不编），只借方法不借元素，给两三个方向。她说不好看就换思路，别在原地微调。
- 她说的词拿不准指什么（比如「饮品卡」「框」），先问一句再动手。
- 否决过的方案别照原样再试；否决针对的是那一版的做法，条件变了可以再提。
- 仓库是公开的：不写服务器地址、域名、密钥、真实聊天内容。演示网址用 `example` 域名。

## 02 必须茶茶点头的事

- 合并到 `main`：她要明确说「可以合 main」。回答选项时说的「可以」不算。
- 把样张（`vbN.html` 等）并进正式页 `index.html`。
- 改生图模板（DESIGN.md §1.6），或者动 `theme` 分支上的东西。
- 改 DESIGN.md 里标了「待确认」「草案」的规矩。

## 03 怎么做事

- 只往 `preview` 推。推之前先 `git fetch`，在 `origin/preview` 最新的基础上改：`tools/apipush.py` 只比较文件，会把本地旧文件盖到远端。推送命令 `python3 tools/apipush.py <远端 preview 当前 sha> preview`，需要 GitHub token。
- 每次改正式页：外壳 `index.html` 的 `const V=` 和各页 `pfix.js?v=`、`ui.js?v=` 一起加 1（DESIGN.md §7.2）。
- 新页、大改先出灰稿，她说可以再上装饰，动效最后全站统一加（DESIGN.md §3.1）。
- 推完告诉她版本号和链接：
  - 最新版（GitHub Pages，从 preview 发布）：`https://gugewang319-spec.github.io/mintchoco-demo/#<页名>`，单页 `…/mintchoco-demo/p/<页名>/index.html`
  - 指定某次提交：`https://rawcdn.githack.com/gugewang319-spec/mintchoco-demo/<40位提交号>/p/<页名>/index.html`（国内偶尔裂图，优先给上面那个）
- 进度、交接、否决理由写在 GitHub 的 Issue 和 PR 评论里，提交说明写清改了什么、为什么。仓库里不另写进度文档和改动日志。定下来的规矩写进 DESIGN.md。

## 04 文档在哪

| 想知道什么 | 看哪里 |
| --- | --- |
| 主题、配色、字体、画风、禁止项 | [docs/DESIGN.md](docs/DESIGN.md) §1–2 |
| 交互规矩、工作流程 | [docs/DESIGN.md](docs/DESIGN.md) §3 |
| 每一页现在长什么样 | [docs/DESIGN.md](docs/DESIGN.md) §4 |
| 组件库怎么用 | [docs/DESIGN.md](docs/DESIGN.md) §5；图鉴 `p/mc/index.html` |
| 动效、性能、工程约定 | [docs/DESIGN.md](docs/DESIGN.md) §6–7 |
| 原型和 PPST 后端怎么对应 | [docs/DESIGN.md](docs/DESIGN.md) §8 |
| 还没定的事 | [docs/DESIGN.md](docs/DESIGN.md) §9 |
| 现在在做什么、做过什么 | GitHub 上打开的 Issue、PR；历史看 git 记录 |

每件事只写在一个地方，别处放链接。过时的内容直接删，历史看 git。

## 05 制作经验

只记出现过两次以上的问题，每条一两句。

- **新字掉回系统字体**：中文字体都是子集，加了新字不重切就会落到系统字（茶茶手机的系统字是手写体）。加字后跑 `python3 tools/mkfonts.py`。
- **类名撞车**：页面样式和组件、旧样式同名（`.no`、`.pp`、`.dk>*`、`.idle`）出过好几次怪 bug。新样式加页面前缀。
- **大面积模糊和多层叠加会卡、会丢层**：随滚动的大面积 `backdrop-filter`、动画元素上的 `filter` 让页面卡顿；OPPO 实机上层数一多，整块会消失。按 DESIGN.md §6.4 做。
- **生图整张贴上去像贴图**：生图和代码画的接缝、光色对不上，会被说「贴图感」。要么整张场景一起生成再拆层，要么只拿生图当参考用代码画。
- **脱离设计文档自由发挥会被退回**：上装饰前先对照 DESIGN.md 的图层顺序和已有组件，用现成的组件和动画，别另画一套。
