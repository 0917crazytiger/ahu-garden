---
title: 第二篇教程要挂在哪里？
description: 给同一件作品添一篇新教程，让两篇文章都能回到作品页。
date: 2026-12-21
work: garden
example: true
---

## 试一试

有一件作品的原稿放在 `content/works/hills/index.md`。你已经写过配色教程，今天又写了一篇《把色卡做成桌面壁纸》。

下面是新教程开头的一部分。把问号换成什么，才能让它出现在这件作品的「相关文章」里？

```yaml
title: 把色卡做成桌面壁纸
section: 图文
work: "?"
date: 2026-12-21
```

<details>
<summary>查看参考答案</summary>

填写 `work: hills`。关联用的是作品目录名。给第二篇文章另取文件名，保留第一篇原稿。构建后，作品页会列出两篇教程，两篇教程也都会有返回作品的链接。

</details>
