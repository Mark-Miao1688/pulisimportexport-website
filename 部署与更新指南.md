# 普利进出口贸易有限公司企业官网

> **品牌**：MiaoPhi（茂菲）  
> **公司中文名**：普利进出口贸易有限公司  
> **免费域名**：`https://pulisimportexport-website.pages.dev`  
> **类型**：静态企业官网（中英双语，共 10 个页面）  
> **托管**：Cloudflare Pages（完全免费）

---

## 一、项目结构

```
pulisimport-website/
├── index.html              中文首页
├── about.html              中文关于我们
├── products.html           中文产品中心
├── news.html               中文新闻动态
├── contact.html            中文联系我们
├── index-en.html           英文首页
├── about-en.html           英文关于我们
├── products-en.html        英文产品中心
├── news-en.html            英文新闻动态
├── contact-en.html         英文联系我们
├── assets/
│   ├── images/logo.jpg     公司 Logo
│   ├── css/style.css       全部样式（含响应式）
│   └── js/main.js          导航 / 表单 / 数字动画
└── 部署与更新指南.md        本文件
```

---

## 二、当前临时预览链接

> ⚠️ 以下仅为本地服务的临时公网隧道，用于预览效果，**不是最终域名**：
> 
> **https://cool-paws-stop.loca.lt**
>
> 首次打开可能需要点击页面上的按钮继续加载。点击顶部导航可切换页面，右上角 **中文 / English** 可切换语言。

**最终正式上线网址**：`https://pulisimportexport-website.pages.dev`（部署后生效）

---

## 三、部署到 Cloudflare Pages（完全免费）

### 步骤 1：注册 Cloudflare 账号
1. 打开 [dash.cloudflare.com](https://dash.cloudflare.com) 注册账号
2. 进入左侧菜单 **Workers & Pages** → **Create application** → **Pages** → **Direct Upload**

### 步骤 2：上传网站
1. **项目名称必须填**：`pulisimportexport-website`（这样才会得到 `pulisimportexport-website.pages.dev`）
2. 把 `pulisimport-website/` 目录里的**所有文件**（包括 10 个 HTML、assets 文件夹、本指南）拖到上传区
3. 点击 **Deploy site**
4. 几秒后会得到临时测试域名，最终域名为：
   ```
   https://pulisimportexport-website.pages.dev
   ```

### 步骤 3：自定义域名（可选）
如果你以后想绑定自己的域名，可以购买 `.com` / `.cn` / `.net` 等域名，然后在 Cloudflare Pages 项目里：
- **Custom domains** → **Set up a custom domain**
- 按提示配置 DNS 解析即可

> **注意**：使用 `.pages.dev` 免费域名**无需购买域名、无需 ICP 备案**，即开即用。

---

## 四、网站内容更新指南

### 1. 修改公司信息、电话、地址
当前网站已使用你的真实信息：
- 电话：`+86 13588589288`
- 地址：`浙江省绍兴市柯桥区天汇大厦1幢119室`
- 邮箱：`info@pulisimport-export.com.cn`

如需修改，打开所有 `.html` 文件，用编辑器的**全局替换**功能批量替换即可。

### 2. 修改 Logo
把新 Logo 文件替换为 `assets/images/logo.jpg`，文件会自动生效。建议尺寸：宽度 400px 以上，高度 80px 左右，背景透明或白色。

### 3. 添加/修改产品分类
编辑 `products.html` 和 `index.html`，找到 `<div class="product-grid">` 区域，复制现有的 `product-card` 块修改即可。同步修改 `products-en.html` 和 `index-en.html` 的英文版。

### 4. 修改新闻内容
编辑 `news.html` 和 `news-en.html`，直接替换标题、日期和摘要。

### 5. 修改首页数据（Hero 统计）
打开 `index.html` 和 `index-en.html`，找到：
```html
<div class="stat-num" data-target="20" data-suffix="+">20+</div>
```
- `data-target="20"` 控制动画滚到的数字
- `data-suffix="+"` 控制后缀
- `20+` 是初始显示值

### 6. 让留言表单真正收到邮件（可选 · 进阶）
默认表单提交是 JS 模拟。如要真正收到客户留言，最简单方案：
1. 注册 [Formspree.io](https://formspree.io)
2. 免费版每月可接收 50 条留言
3. 在 `contact.html` 和 `contact-en.html` 中把 `<form>` 改为：
   ```html
   <form action="https://formspree.io/f/你的ID" method="POST">
   ```

### 7. 替换地图
打开 `contact.html` 和 `contact-en.html`，找到地图占位区域，替换为百度地图或高德地图的嵌入代码。

---

## 五、Cloudflare Pages 重新部署

每次修改完文件后：
1. 回到 [dash.cloudflare.com](https://dash.cloudflare.com)
2. 进入你的 Pages 项目
3. 点击 **Create new deployment** → 上传修改后的文件
4. 等待几秒后，`https://pulisimportexport-website.pages.dev` 自动更新

更高级的方式：绑定 GitHub 仓库，每次 `git push` 自动部署。

---

## 六、常见问题

| 问题 | 解决 |
|------|------|
| 网站访问慢？ | Cloudflare Pages 全球 CDN，自动选最近节点 |
| 域名打不开？ | `.pages.dev` 在国内部分地区可能需要等待 DNS 生效 |
| 怎么加新页面？ | 复制任一 `.html` 文件，修改内容，在导航栏加链接 |
| 移动端显示异常？ | CSS 已做响应式适配，可用 Chrome DevTools 设备模式调试 |
| 中英文切换不生效？ | 检查页面链接是否指向正确的 `-en.html` 或 `.html` |
| 想换正式域名？ | 购买域名后，在 Cloudflare Pages 里绑定即可 |

---

## 七、维护 Checklist

- [x] 网站代码已完成（中英双语 10 页）
- [x] Logo 已替换为 MiaoPhi 品牌
- [x] 真实联系信息已更新（电话、地址、邮箱）
- [ ] 上传到 Cloudflare Pages 获取正式域名
- [ ] 上传真实公司产品图片（可选）
- [ ] 接入真实留言表单（可选）
- [ ] 配置百度/高德地图（可选）
- [ ] 配置网站统计（百度统计 / Google Analytics，可选）

---

**网站已就绪，上传到 Cloudflare Pages 即可正式上线！**
