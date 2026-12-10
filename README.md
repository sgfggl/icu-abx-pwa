# ICU 抗感染用药速查 (PWA)

面向 ICU 临床医生的**手机优先、离线可用**抗菌与抗真菌药物速查 PWA，重点覆盖**肝肾功能不全 / RRT (IHD, CRRT, 腹透) / ARC 剂量调整**、**NMPA 说明书与国内外指南/共识对照**，以及**中国国产特色/创新抗菌药**。

## 本地预览

无需安装 Node.js 或构建工具，直接用 Python 启动本地静态服务器即可：

```bash
cd /Users/gaofei/.gemini/antigravity/scratch/icu-abx-pwa
python3 -m http.server 8080
```

然后在浏览器访问 `http://localhost:8080`（手机在同一 Wi-Fi 下访问电脑局域网 IP:8080 即可体验）。

## 部署到手机桌面 (PWA)

由于 Service Worker 离线安装需要 HTTPS，推荐将本项目文件夹免费部署到以下任一静态托管服务：
- **Cloudflare Pages / Vercel / Netlify**：直接拖拽或关联 Git 仓库即可生成 HTTPS 链接。
- **GitHub Pages**：推送到仓库并开启 Pages。

部署后用手机打开链接：
- **iPhone (Safari)**：点击底部“分享”按钮 → 选择“添加到主屏幕”。
- **Android (Chrome / Edge)**：点击右上角安装提示或菜单中的“安装应用 / 添加到主屏幕”。

## 目录结构

- `index.html`：应用入口
- `manifest.webmanifest` / `sw.js`：PWA 清单与离线缓存服务
- `css/styles.css`：手机优先响应式样式与夜班深色模式
- `js/app.js`：主交互逻辑、拼音/商品名检索、状态联动高亮
- `js/calculators.js`：Cockcroft-Gault CrCl（支持 μmol/L 及 IBW/AdjBW）、CKD-EPI 2021 eGFR、Child-Pugh 计算器
- `js/storage.js`：本机收藏、历史记录、个人/院内备注与 JSON 备份恢复
- `js/data/`：模块化药品库（可直接编辑扩充）
  - `beta-lactams.js`：碳青霉烯、酶抑制剂复方（含头孢哌酮舒巴坦 1:1/2:1、哌拉西林舒巴坦、美洛西林舒巴坦）、头孢与单环类
  - `gram-positive.js`：抗 G+ 球菌（含中国原研康替唑胺、国产去甲万古霉素）
  - `gram-negative.js`：抗耐药 G- 菌（含国产多黏菌素 B 50万U 换算、CMS、依拉环素、替加环素、阿米卡星、磷霉素钠）
  - `other-abx.js`：喹诺酮（含中国原研奈诺沙星）、TMP-SMX、甲硝唑
  - `antifungals.js`：ICU 核心抗真菌药（伏立康唑、卡泊芬净、米卡芬净、氟康唑、两性霉素 B 脂质体/ABCD、泊沙康唑）
