// 墙上那张世界地图：陆地轮廓在构建时算好，住过的地方取自食案卷宗。
import { geoEquirectangular, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import land from 'world-atlas/land-110m.json';
import snapshot from '../data/world.json';

type Home = { id: string; name: { zh: string; en: string }; at: [number, number]; from?: string; to?: string; cases?: number };

// 线上取不到（没联网、食案卷宗还没发布这个文件）就用仓库里的快照
async function homes(): Promise<Home[]> {
  try {
    const r = await fetch('https://davidhua04.github.io/food/world.json', { signal: AbortSignal.timeout(5000) });
    if (r.ok) return (await r.json()).homes;
  } catch {}
  return snapshot.homes as Home[];
}

// 和食案卷宗一样的十二个月墨色
const INKS = ['#55627a', '#7a5a86', '#a8456b', '#587a2c', '#34753f', '#12766f', '#1c6a99', '#8c5c08', '#a05412', '#ab3f18', '#84452b', '#42627a'];
const ink = (d?: string) => INKS[Number(d?.split('-')[1]) - 1] ?? '#4b544f';

// 画在 [x, y, w, h] 这个框里，太平洋居中
export async function worldMap([x, y, w, h]: number[]) {
  const k = w / 360, proj = geoEquirectangular().rotate([-175, 0]).scale(k * 180 / Math.PI).translate([x + w / 2, y + h / 2 + 12 * k]);
  const path = geoPath(proj), list = await homes();
  const shore = path(feature(land as any, (land as any).objects.land) as any) ?? '';
  const at = (h: Home) => proj(h.at)!.map(n => +n.toFixed(1));
  const routes = list.slice(1).map((h, i) => {
    const [a, b] = [at(list[i]), at(h)], [dx, dy] = [b[0] - a[0], b[1] - a[1]], bend = Math.abs(dx) > 60 ? .22 : .4;
    const c = [a[0] + dx / 2 + dy * bend, a[1] + dy / 2 - dx * bend].map(n => n.toFixed(1));
    return `<path d="M${a}Q${c} ${b}" stroke="${ink(h.from)}" stroke-width="2.4" stroke-dasharray="6 4" fill="none"/>`;
  });
  const marks = list.map(h => {
    const [px, py] = at(h);
    return `<circle cx="${px}" cy="${py}" r="9" fill="none" stroke="#6b4020" stroke-width="2.5" opacity=".35"/><circle cx="${px + 1.5}" cy="${py - 1}" r="7.5" fill="none" stroke="#6b4020" stroke-width="1.2" opacity=".3"/>`
      + `<circle cx="${px}" cy="${py}" r="4.2" fill="#b4232a" stroke="#6d1217" stroke-width="1"/>`;
  });
  return `<path d="${shore}" fill="#d9c995" stroke="#8b7a52" stroke-width="1"/>${routes.join('')}${marks.join('')}`;
}
