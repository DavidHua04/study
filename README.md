# 书房 / The Study

我的爱好都收在这间屋子里。英文：https://davidhua04.github.io/study/ ，中文：https://davidhua04.github.io/study/zh/

桌上的地图通往[食案卷宗](https://github.com/DavidHua04/food)，右墙的书架通往 `/shelf/`，中文版暗格通往 `/zh/drawer/` 的网络小说卡片目录。笔记本和运动装备还在布置。

- 画面在 `src/components/Desk.astro`：背墙、右墙的书架、桌面、桌上立着的东西，各是一张 SVG 平面，用 CSS 3D 摆进同一个透视里。背墙在 z = 0，眼睛平时在 (800, 100, 900)。
- 能点的东西是带 `data-spot` 的链接，里面的 `.ring` 是指上去时出现的红铅笔虚线，也是推近时量大小用的框。
- 镜头在 `src/client/desk.js`：推近时眼睛沿着“眼睛 → 目标”的线往前走，再挪透视原点把目标放到画面正中。地址里的 `#shelf` 这类就是当前看着的东西，Esc 或浏览器后退能拉回全景。
- 地图链接带着 `?from=study`，食案卷宗看到它就挂一条回书房的丝带；从那边回来时地址是 `#map`，镜头先停在地图上再拉远。
- 暗格（网络小说的卡片目录）和[设定集](https://davidhua04.github.io/ArcaneOS/index.html)只在中文版：是书架第二层最靠墙角的两本普通书（左边卡片目录，右边设定集），外观、指上去的样子都和别的书一样，不做标记（`Desk.astro` 的 `hushed`）。
- 书架的书在 `src/data/books.yaml`，暗格卡片目录的网络小说在 `src/data/novels.yaml`，两个文件开头写着怎么加。页面分别是 `src/components/Shelf.astro`、`src/components/Drawer.astro`。
- 唱片架的音乐剧和歌舞片在 `src/data/musicals.yaml`，`plays` 是听过的遍数，页面按它排序；页面是 `src/components/Records.astro`。
- 唱片架下层的单曲在 `src/data/singles.yaml`，按类分格、格里按音乐人分组；歌多的写成 `albums`，页面上是一个套装盒，点开是按专辑分栏的曲目单。
- 书架最上层的幻灯机里是电影、动画和剧集，数据在 `src/data/films.yaml`，一盒一类；`with` 是同一套的其他几部。书架下面几层在书桌高度以下，镜头推过去会被书桌挡住，新东西别放那里。
- 背墙右边挂满画的那一片是证书墙，学完的网课在 `src/data/courses.yaml`，一年一面；和主页 Online Courses 那一节是同一份清单，改的时候两边一起改。学校的中文名、印章字、框的样式在 `src/components/Certs.astro` 的 `SCHOOLS`。证书是“书房”发的，不冒充学校。
- 衣帽钩底下墙角的乐器只是一张卡片，文字在 `src/lib/text.ts` 的 `spots.instruments`。
- 带 `go` 的东西（地图、名片、书架、唱片、幻灯机、证书墙、暗格、设定集）点了先推到占满画面再走进去；从里面回来时地址是 `#map`、`#namecard`、`#shelf`、`#records`、`#lantern`、`#certs`、`#secret`、`#lore`，镜头先停在上面再拉远。
- 桌上的名片通往主页 davidhua04.github.io（简历，只有英文）。
- 地图上的住处取自食案卷宗发布的 `world.json`，取不到就用 `src/data/world.json`。

## 命令

- `npm run dev`
- `npm run build`

推送到 `main` 后由 GitHub Actions 发布。
