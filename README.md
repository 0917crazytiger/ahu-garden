# Ahu 的数字花园

[进入花园](https://0917crazytiger.github.io/ahu-garden/) · [精选作品](https://0917crazytiger.github.io/ahu-garden/works/) · [动手练习](https://0917crazytiger.github.io/ahu-garden/questions/) · [查看发布进度](https://github.com/0917crazytiger/ahu-garden/actions)

把试得出效果的作品、图文教程和练习放在一起。第一次来可以从[山野色卡](content/works/hills/index.md)开始，跟着[配色教程](content/notes/three-colors.md)做一张卡片，再试着只改变圆点的颜色。

![向阳的山坡与小屋](assets/garden.svg)

## 先改这三道题

每一题都是一份独立的 Markdown。点击下表中的题名即可查看原稿。在 GitHub 网页点铅笔编辑，或在本地用 Obsidian 打开 `content/` 文件夹。

| 练习原稿 | 对应作品 | 动手目标 |
| --- | --- | --- |
| [01 怎样只改变圆点的颜色？](content/questions/01-color.md) | [山野色卡](content/works/hills/index.md) | 找到控制强调色的 CSS 规则 |
| [02 第二篇教程要挂在哪里？](content/questions/02-garden.md) | [一座数字花园](content/works/garden/index.md) | 用作品目录名关联另一篇文章 |
| [03 十五分钟够写下什么？](content/questions/03-timer.md) | [一刻钟](content/works/quarter/index.md) | 给作品写三句话的介绍 |

换题时，改标题、摘要、题干和折叠答案，把 `example` 改为 `false`。保留文件名就能保留已分享的地址。若题目换了对应作品，同时调整 `work` 和正文里的手写链接。新增题目可复制[练习模板](templates/question.md)到 `content/questions/04-name.md`。练习按文件名中的数字排序，网站会自动更新列表、下一题和作品页。

## 本地预览

使用 Node.js 22 和 npm。换一台电脑时，先用 `git clone https://github.com/0917crazytiger/ahu-garden.git` 下载项目。在项目根目录首次运行以下命令。

```sh
npm ci --ignore-scripts
npm run dev
```

打开 [本地首页](http://localhost:4173/) 或 [本地练习页](http://localhost:4173/questions/)。编辑内容并保存，网页就会刷新。Windows PowerShell 如限制脚本运行，可以把 `npm` 写成 `npm.cmd`。按 Ctrl+C 结束预览。

| 命令 | 用途 |
| --- | --- |
| `npm run preview` | 生成可双击打开的 `preview/index.html`，适合离线阅读 |
| `npm test` | 在临时副本中验证站内链接、离线版、Pages 子路径、日期、草稿和文章关联 |
| `npm run build` | 生成静态网站 `_site/`。项目子路径通过环境变量 `SITE_URL` 指定 |

## 发布第一件真实作品

1. 在 [站点资料](content/_data/garden.json) 和[关于页](content/about.md)里确认署名、介绍和导航。当前的 Ahu、首批作品、文章、日期、收藏及练习均为示例。
2. 新建 `content/works/my-project/`，把[作品模板](templates/work.md)复制为该目录的 `index.md`。填写标题、摘要和日期，把封面图片放到同一目录，在 `cover` 中填图片文件名。没有封面可留空。首页按首发日倒序选取最多三件推荐作品。
3. 用[图文模板](templates/lesson.md)创建 `content/notes/my-first-lesson.md`。填入 `work: my-project`。作品页会自动出现相关文章，文章开头和结尾都有返回入口。同一件作品可以关联多篇文章。
4. 在练习里填写同一个 `work`。用 `npm run dev` 走一遍作品、教程和练习。删除演示作品之前，先改掉其他原稿中的相关链接和 `work`，然后运行 `npm test`。

有配图时，文章可用 `content/notes/my-first-lesson/index.md`，将图片放在同一目录，用 `![步骤说明](step-1.png)` 引用。文内链接使用相对路径，例如从 `content/notes/my-first-lesson.md` 链到 `../works/my-project/index.md`。构建时会转为网站地址。请用标准 Markdown，双链语法需要先转为普通链接。

### 编辑约定

- `date` 是首次发布日，使用 `YYYY-MM-DD`。`created` 记录创作日，`updated` 记录最近修订日。修订不会改变作品和文章的首发顺序。填未来日期也会发布。
- [随笔模板](templates/note.md)可以不填 `work`。[收藏模板](templates/link.md)放在 `content/links/`，链接需为完整网址。B 站和公众号链接按需填写，未填时不会显示按钮。
- 作品、配图、文章和练习都用稳定的英文文件名。不要在 `preview/` 或 `_site/` 修改原稿，这些目录会在构建时重建。
- 此仓库用于公开内容。私人笔记、草稿、未授权素材和密钥请放在仓库之外。原始 HTML 会按原样渲染，只使用自己信任的内容。

## 用 Obsidian 写作

将 `content/` 单独作为公开写作库，使用相对路径和 Markdown 链接。新笔记先放在本地的 `drafts/`，写好后移到对应栏目。带图文章可按文件夹整理，例如 `notes/my-post/index.md` 和 `notes/my-post/photo.jpg`。图文、作品和练习支持同目录配图，普通随笔可以只用一份 Markdown。

已配置本地自动发布的设备会在停止编辑后检查公开原稿，再推送到 GitHub。公开目录里的保存操作会触发发布。未完成的改稿留在草稿目录，不要把私人笔记混进公开栏目。移动或删除已发布文件需先核对旧链接，再手动提交。

自动同步配置仅保存在本机。克隆仓库到新设备后，请用下面的 Git 命令更新，或另外配置同步。多台设备编辑时，先拉取再修改。

## 更新网站

在另一台设备开始写作前，先拉取最新版本。若在 GitHub 网页上直接保存到 `main`，本地编辑前同样需要拉取。下面以更新第一题为例。

```sh
git pull --ff-only
# 编辑并保存题目
npm test
git add content/questions/01-color.md
git diff --cached
git commit -m "更新配色练习"
git push
```

[发布工作流](.github/workflows/pages.yml)在推送到 `main` 时运行测试和构建，再把 `_site/` 发布到 GitHub Pages。可在仓库的 Actions 页面查看进度或重跑。网站不依赖云服务器或数据库。换机器时克隆仓库并按上面的步骤安装依赖即可。
