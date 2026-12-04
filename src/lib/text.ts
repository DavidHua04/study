// 两版界面各写各的，不是逐句对译。
export type Lang = 'zh' | 'en';
export const text = {
  zh: {
    site: '书房', desc: '我的爱好都收在这间屋子里。', hint: '点房间里的东西看看', list: '房间里有', back: '回到书房', enter: '进去看看',
    building: '还在布置。', noScript: '这间书房需要 JavaScript 才能走动。下面是房间里的东西：',
    spots: {
      map: ['世界地图', '食案卷宗：搬到哪里，就吃遍哪里的餐厅。'],
      shelf: ['书架', '喜欢、看过不止一遍的书、电影、剧集和动漫。'],
      records: ['一排唱片', '音乐剧。'],
      notebook: ['笔记本', '写作。'],
      certs: ['墙上的证书', '学过的网课。'],
      gear: ['衣帽钩上的运动装备', '运动。'],
      secret: ['一本凸出来的书', '书脊上写着“勿动”。'],
    },
  },
  en: {
    site: 'The Study', desc: 'Everything I love doing, kept in one room.', hint: 'Click anything in the room', list: 'In this room', back: 'Back to the study', enter: 'Step inside',
    building: 'Still being set up.', noScript: 'This study needs JavaScript to walk around. Here is what is in the room:',
    spots: {
      map: ['World map', 'The Food Files: wherever I move, I eat my way through the restaurants.'],
      shelf: ['Bookshelf', 'Books, films, series and anime I love and keep coming back to.'],
      records: ['Records', 'Musicals.'],
      notebook: ['Notebook', 'Writing.'],
      certs: ['Certificates', 'Online courses.'],
      gear: ['Sports gear', 'Sports.'],
    },
  },
} as const;
export const root = (lang: Lang) => import.meta.env.BASE_URL.replace(/\/?$/, '/') + (lang === 'zh' ? 'zh/' : '');
// 本地开发时没有 /food/，直接去线上
export const food = (lang: Lang) => (import.meta.env.DEV ? 'https://davidhua04.github.io' : '') + '/food/' + (lang === 'zh' ? 'zh/' : '');
