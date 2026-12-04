# 书房 / The Study

我的爱好都收在这间屋子里。

现在有两版原型：

- 2.5D 书房（主推）：https://davidhua04.github.io/study/desk/ ，中文：https://davidhua04.github.io/study/zh/desk/
- 2D 书房（早期草稿）：https://davidhua04.github.io/study/ ，中文：https://davidhua04.github.io/study/zh/

桌上的地图通往[食案卷宗](https://github.com/DavidHua04/food)。书架、唱片、笔记本、证书和运动装备还在布置。

## 2.5D 书房

- 画面在 `src/components/Desk.astro`：背墙、右墙的书架、桌面、桌上立着的东西，各是一张 SVG 平面，用 CSS 3D 摆进同一个透视里。背墙在 z = 0，眼睛平时在 (800, 100, 900)。
- 能点的东西是带 `data-spot` 的链接，里面的 `.ring` 是指上去时出现的红铅笔虚线，也是推近时量大小用的框。
- 镜头在 `src/client/desk.js`：推近时眼睛沿着“眼睛 → 目标”的线往前走，再挪透视原点把目标放到画面正中。地址里的 `#shelf` 这类就是当前看着的东西，Esc 或浏览器后退能拉回全景。
- 暗格（一本写着“勿动”的书）只在中文版。

## 2D 书房

- 整间书房是 `src/components/Room.astro` 里的一张 1600 × 900 的画，镜头在 `src/client/study.js`，改的是 viewBox。

地图上的住处取自食案卷宗发布的 `world.json`，取不到就用 `src/data/world.json`。

## 命令

- `npm run dev`
- `npm run build`

推送到 `main` 后由 GitHub Actions 发布。
