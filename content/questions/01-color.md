---
title: "怎样只改变圆点的颜色？"
description: 给山野色卡换一个强调色，保留卡片的底色和标题颜色。
date: 2026-12-21
work: hills
example: true
---

## 试一试

在[《用三种颜色做一张作品卡片》](../notes/three-colors.md)的示例里，圆点和标题放在一起。现在想让圆点从暖黄变成草绿 `#73966C`。下面这三行里，只需要改哪一行？

```css
article { background: #F9F6EB; }
strong { color: #264D41; }
strong::before { background: #EDA84C; }
```

改完保存文件并刷新页面。检查一下，米白的背景和松绿的标题都还在吗？

<details>
<summary>查看参考答案</summary>

只改第 3 行，把 `strong::before` 的 `background` 换成 `#73966C`。圆点画在标题前面的伪元素上，因此改它的背景色不会影响标题。

</details>
