// 两版界面各写各的，不是逐句对译。
export type Lang = 'zh' | 'en';
export const text = {
  zh: {
    site: '书房', desc: '我的爱好都收在这间屋子里。', back: '回到书房', enter: '进去看看',
    building: '还在布置。', noScript: '这间书房需要 JavaScript 才能走动。',
    spots: {
      map: ['世界地图', '食案卷宗：搬到哪里，就吃遍哪里的餐厅。'],
      shelf: ['书架', '喜欢、看过不止一遍的书、电影、剧集和动漫。'],
      records: ['一排唱片', '音乐剧。'],
      notebook: ['笔记本', '写作。'],
      certs: ['墙上的证书', '学过的网课。'],
      gear: ['衣帽钩上的运动装备', '运动。'],
      secret: ['一本凸出来的书', '书脊上写着“勿动”。'],
    },
    shelf: {
      title: '书架', desc: '喜欢、看过不止一遍的书。', back: '回到书房', close: '放回去', by: '作者', unknown: '作者不详',
      series: '一套 {} 本，装在一个函套里。', vol: '《{}》第 {} 本', open: '打开函套', shut: '合上函套',
      same: '同一位作者的书还有 {} 本，架上已经探出来了。', count: '{} 本', hint: '点一本书，把它抽出来看看。',
      shelves: {} as Record<string, string>,
    },
    drawer: {
      title: '卡片目录', desc: '暗格里的网络小说。', back: '回到书房', close: '放回去', cards: '{} 张', clip: '回形针夹着 {} 张：',
      hint: '拉开一个抽屉。',
    },
  },
  en: {
    site: 'The Study', desc: 'Everything I love doing, kept in one room.', back: 'Back to the study', enter: 'Step inside',
    building: 'Still being set up.', noScript: 'This study needs JavaScript to walk around.',
    spots: {
      map: ['World map', 'The Food Files: wherever I move, I eat my way through the restaurants.'],
      shelf: ['Bookshelf', 'Books, films, series and anime I love and keep coming back to.'],
      records: ['Records', 'Musicals.'],
      notebook: ['Notebook', 'Writing.'],
      certs: ['Certificates', 'Online courses.'],
      gear: ['Sports gear', 'Sports.'],
    },
    shelf: {
      title: 'Bookshelf', desc: 'Books I love and keep coming back to.', back: 'Back to the study', close: 'Put it back', by: 'By', unknown: 'Author unknown',
      series: 'A set of {}, kept together in a slipcase.', vol: 'Book {1} of {0}', open: 'Open the slipcase', shut: 'Close the slipcase',
      same: '{} more by the same author, nudged forward on the shelf.', count: '{} books', hint: 'Pick a book to pull it out.',
      shelves: { 中国文学: 'Chinese literature', 外国文学: 'World literature', 科幻: 'Science fiction', 思想与科学: 'Ideas and science', 童书: "Children's books" } as Record<string, string>,
    },
  },
} as const;
export const root = (lang: Lang) => import.meta.env.BASE_URL.replace(/\/?$/, '/') + (lang === 'zh' ? 'zh/' : '');
// 本地开发时没有 /food/，直接去线上
export const food = (lang: Lang) => (import.meta.env.DEV ? 'https://davidhua04.github.io' : '') + '/food/' + (lang === 'zh' ? 'zh/' : '');
