// 两版界面各写各的，不是逐句对译。
export type Lang = 'zh' | 'en';
export const text = {
  zh: {
    site: '书房', desc: '我的爱好都收在这间屋子里。', back: '回到书房', enter: '进去看看',
    building: '还在布置。', noScript: '这间书房需要 JavaScript 才能走动。',
    spots: {
      map: ['世界地图', '食案卷宗：搬到哪里，就吃遍哪里的餐厅。'],
      shelf: ['书架', '喜欢、看过不止一遍的书。'],
      lantern: ['一台幻灯机', '电影、动画和剧集。'],
      records: ['一排唱片', '音乐剧和歌舞片，还有随机播放的单曲。'],
      notebook: ['笔记本', '写作。'],
      certs: ['墙上的证书', '学过的网课。'],
      gear: ['衣帽钩上的运动装备', '运动。'],
      instruments: ['墙角落灰的乐器', '都学过，现在大多不会了。', ['钢琴：小学学了 8 年', '次中音号：在交响乐团吹了 2 年', '小号：在鼓号队吹了 1 年', '口琴：学了 2 年', '现在唯一还能吹得又响又流畅的：口哨。不算乐器。']],
      secret: ['一本书', '网络小说的卡片目录。'],
      lore: ['一本书', '各个时期写的设定集。'],
      namecard: ['一张名片', '学历、经历和简历，在主页上。'],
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
    records: {
      title: '唱片架', desc: '上层是音乐剧和歌舞片，下层是平时随机播放的单曲。', back: '回到书房', close: '放回去', hint: '挑一张放到唱机上。',
      empty: '唱机空着。', plays: '听了 {} 遍', total: '一共 {} 遍', by: '作曲', aka: '也叫', film: '电影', album: '概念专辑', stage: '舞台剧',
      lp: '音乐剧', singles: '单曲', artist: '音乐人', from: '出自', tracks: '{} 首', shut: '合上盒子', with: '合作', unknown: '作者不详',
      crates: {} as Record<string, string>,
    },
    lantern: {
      title: '幻灯机', desc: '电影、动画和剧集，一盒一类。', back: '回到书房', close: '取下来', hint: '挑一片放进幻灯机。',
      empty: '幻灯机还没点亮。', count: '{} 片', set: '同一套还有：', boxes: {} as Record<string, string>,
    },
    certs: {
      title: '证书墙', desc: '学完的网课，一年挂一面墙。', back: '回到书房', close: '挂回去', hint: '点一张取下来看看。',
      count: '{} 门课', one: '{} 门课', kick: '结业证书', head: '结业证书', certify: '兹证明', name: '华祎恺', done: '已学完',
      from: '授课', year: '{} 年', go: '去上课 ↗', fine: '书房自己发的，没有学分。', sign: '书房',
    },
  },
  en: {
    site: 'The Study', desc: 'Everything I love doing, kept in one room.', back: 'Back to the study', enter: 'Step inside',
    building: 'Still being set up.', noScript: 'This study needs JavaScript to walk around.',
    spots: {
      map: ['World map', 'The Food Files: wherever I move, I eat my way through the restaurants.'],
      shelf: ['Bookshelf', 'Books I love and keep coming back to.'],
      lantern: ['Magic lantern', 'Films, animation and series.'],
      records: ['Records', 'Musicals, movie musicals and the singles on shuffle.'],
      notebook: ['Notebook', 'Writing.'],
      certs: ['Certificates', 'Online courses.'],
      gear: ['Sports gear', 'Sports.'],
      instruments: ['Dusty instruments', 'I learned all of these. Most of it is gone now.', ['Piano: eight years, through primary school', 'Euphonium: two years in the school orchestra', 'Trumpet: one year in the drum and bugle band', 'Harmonica: two years', 'The only one still loud and fluent: whistling. Not an instrument.']],
      namecard: ['Calling card', 'Education, experience and my CV, on the homepage.'],
    },
    shelf: {
      title: 'Bookshelf', desc: 'Books I love and keep coming back to.', back: 'Back to the study', close: 'Put it back', by: 'By', unknown: 'Author unknown',
      series: 'A set of {}, kept together in a slipcase.', vol: 'Book {1} of {0}', open: 'Open the slipcase', shut: 'Close the slipcase',
      same: '{} more by the same author, nudged forward on the shelf.', count: '{} books', hint: 'Pick a book to pull it out.',
      shelves: { 中国文学: 'Chinese literature', 外国文学: 'World literature', 科幻: 'Science fiction', 思想与科学: 'Ideas and science', 童书: "Children's books" } as Record<string, string>,
    },
    records: {
      title: 'Records', desc: 'Musicals up top, and the singles I keep on shuffle below.', back: 'Back to the study', close: 'Put it back', hint: 'Pick one for the turntable.',
      empty: 'Nothing on the turntable.', plays: 'Played {} times', total: '{} plays in all', by: 'Music by', aka: 'Also called', film: 'Film', album: 'Concept album', stage: 'Stage',
      lp: 'Musicals', singles: 'Singles', artist: 'By', from: 'From', tracks: '{} tracks', shut: 'Close the box', with: 'With', unknown: 'Unknown',
      crates: { 电影: 'Film', 动画与游戏: 'Animation and games', 古典与交响: 'Classical and orchestral', 独奏: 'Soloists', 歌: 'Songs' } as Record<string, string>,
    },
    lantern: {
      title: 'Magic Lantern', desc: 'Films, animation and series, a box for each.', back: 'Back to the study', close: 'Take it out', hint: 'Slide one into the lantern.',
      empty: 'The lantern is dark.', count: '{} slides', set: 'In the same set:',
      boxes: { 动画电影: 'Animated films', 动画剧集: 'Animated series', 电影: 'Films', 剧集: 'Series' } as Record<string, string>,
    },
    certs: {
      title: 'Certificates', desc: 'Online courses I finished, one wall a year.', back: 'Back to the study', close: 'Hang it back', hint: 'Take one down for a closer look.',
      count: '{} courses', one: '{} course', kick: 'Certificate', head: 'Certificate of Completion', certify: 'This is to certify that', name: 'David Hua', done: 'has completed',
      from: 'Taught at', year: 'in the year {}', go: 'Go to the course ↗', fine: 'Issued by the Study itself. No credit, all interest.', sign: 'The Study',
    },
  },
} as const;
export const root = (lang: Lang) => import.meta.env.BASE_URL.replace(/\/?$/, '/') + (lang === 'zh' ? 'zh/' : '');
// 主页（简历）只有英文；本地开发时没有，直接去线上
export const cv = () => (import.meta.env.DEV ? 'https://davidhua04.github.io' : '') + '/';
// 本地开发时没有 /food/，直接去线上
export const food = (lang: Lang) => (import.meta.env.DEV ? 'https://davidhua04.github.io' : '') + '/food/' + (lang === 'zh' ? 'zh/' : '');
