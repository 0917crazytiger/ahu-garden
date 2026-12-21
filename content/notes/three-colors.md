---
title: 用三种颜色做一张作品卡片
description: 从山野色卡挑出背景色、文字色和强调色，做一张能在浏览器里打开的卡片。
section: 图文
created: 2026-12-15
date: 2026-12-17
updated: 2026-12-18
work: hills
---

给一张小卡片配色，先给每种颜色安排一件事。米白铺底，松绿写字，暖黄只用在最想让人注意的地方。

<div style="margin:1.25em 0;padding:1.6em;background:#F9F6EB;color:#264D41;border:1px solid #dddfcd;border-radius:16px">
  <span style="display:inline-block;width:14px;height:14px;border-radius:50%;background:#EDA84C"></span>
  <strong style="font-size:1.2em;margin-left:6px">山野色卡</strong>
  <div>把傍晚的山色带回桌面。</div>
</div>

## 1. 从一幅画里选颜色

![山野色卡的远山、松林和落日，以及下方的五个色块](../works/hills/cover.svg)

打开[山野色卡](../works/hills/index.md)，点色块可以复制色值。我们用松绿 `#264D41`、米白 `#F9F6EB` 和暖黄 `#EDA84C`。另外两种绿先留着。

## 2. 保存一张能打开的卡片

把下面这段复制到纯文本编辑器里，以 UTF-8 保存为 `card.html`。双击文件，在浏览器里看效果。

```html
<!doctype html>
<meta charset="utf-8">
<title>山野色卡</title>
<style>
  article {
    max-width: 32em;
    margin: 15vh auto;
    padding: 1.6em;
    border: 1px solid #dddfcd;
    border-radius: 16px;
    font: 18px/2 sans-serif;
    background: #F9F6EB;
    color: #264D41;
  }
  strong { font-size: 1.2em; }
  strong::before {
    content: "";
    display: inline-block;
    width: 14px;
    height: 14px;
    margin-right: 10px;
    border-radius: 50%;
    background: #EDA84C;
  }
</style>
<article>
  <strong>山野色卡</strong>
  <div>把傍晚的山色带回桌面。</div>
</article>
```

## 3. 给自己留个小练习

把暖黄色换成草绿 `#73966C`，保存文件，刷新浏览器。只有标题前面的圆点变绿，文字和背景都没变，就做对了。

<details>
<summary>打开文件看到了代码，怎么办？</summary>
<p>检查文件名是否变成了 <code>card.html.txt</code>。在 Windows 记事本中另存时选择“所有文件”，文件名填写 <code>card.html</code>，再用浏览器打开它。</p>
</details>
