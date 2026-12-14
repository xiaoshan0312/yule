// 作品与角色数据。想加作品/角色，照着抄一份改名字和图片路径就行。
export const SITE = {
  name: '游戏推荐',
  tagline: '致所有爱 galgame 的玩家'
}

export const WORKS = [
  {
    id: 'summer-pockets',
    title: '夏日口袋',
    en: 'Summer Pockets',
    company: 'Key',
    year: 2018,
    tags: ['恋爱', '夏日', '离岛'],
    cover: './images/cang.jpg',
    desc: '远离本岛的离岛上，一个捧着笔记本的少年与七位少女相遇的夏天。',
    links: [
      { label: '页面', url: 'https://www.touchgal.pro/57cfaca9' },
      { label: 'Steam', url: 'https://store.steampowered.com/app/897220/Summer_Pockets/' }
    ],
    chars: [
      { name: '九岛鸥', text: '我将跨越七大洋去与你相见', pic: './images/ou.jpg' },
      { name: '鸣濑白羽', text: '请不要与我扯上关系', pic: './images/baiyu.jpg' },
      { name: '紬文德斯', text: '现在的时光绝对不是没有意义的', pic: './images/you.jpg' },
      { name: '空门苍', text: '一定还会再见的', pic: './images/cang.jpg' }
    ]
  },
  {
    id: 'tsuki-u',
    title: '近月少女的礼仪',
    en: '月に寄りそう乙女の作法',
    company: 'Navel',
    year: 2012,
    tags: ['女装', '学园', '日常'],
    cover: './images/luna3.png',
    desc: '女装少年大藏游星化名小仓朝日，进入服饰设计学院，侍奉樱小路露娜。',
    links: [
      { label: '页面', url: 'https://www.touchgal.pro/3faab6a4' },
      { label: 'Steam', url: 'https://store.steampowered.com/app/1776970/' }
    ],
    chars: [
      { name: '樱小路露娜', text: '一定还会再见的', pic: './images/luna.png' },
      { name: '樱小路露娜', text: '一定还会再见的', pic: './images/luna1.jpg' },
      { name: '樱小路露娜', text: '一定还会再见的', pic: './images/luna2.png' },
      { name: '樱小路露娜', text: '一定还会再见的', pic: './images/luna3.png' }
    ]
  },
  {
    id: 'kami-no-ue',
    title: '纸上的魔法使',
    en: '紙の上の魔法使い',
    company: 'ウグイスカグラ',
    year: 2014,
    tags: ['魔法', '学园', '剧情'],
    cover: './images/fei.png',
    desc: '学园里流传着会自己书写故事的「书」，少女们的命运被书页左右。',
    links: [
      { label: '页面', url: 'https://www.touchgal.pro/856ee6ce' },
      { label: 'Steam', url: 'https://store.steampowered.com/app/3771230/' }
    ],
    chars: [
      { name: '月社妃', text: '请把我当成过去，请把我当成回忆', pic: './images/fei.png' },
      { name: '日向彼方', text: '一定还会再见的', pic: './images/bifang.jpg' },
      { name: '游行寺夜子', text: '一定还会再见的', pic: './images/yezi.png' },
      { name: '伏见理央', text: '一定还会再见的', pic: './images/liyang.png' }
    ]
  },
  {
    id: 'sakura-no-toki',
    title: '樱之刻',
    en: 'サクラノ刻',
    company: '枕',
    year: 2023,
    tags: ['美术', '剧情', '续作'],
    cover: './images/ling.png',
    desc: '以天才画家为主角，承接《樱之诗》的后续篇章。',
    links: [
      { label: '页面', url: 'https://www.touchgal.pro/a02d905b' },
      { label: '官网', url: 'https://www.makura-soft.com/sakuranotoki/' }
    ],
    chars: [
      { name: '御樱禀', text: '请把我当成过去，请把我当成回忆', pic: './images/ling.png' },
      { name: '鸟谷真琴', text: '我将跨越七大洋去与你相见', pic: './images/zhenqin.png' },
      { name: '蓝', text: '只要你希望，那么不管发生什么事我都会把你留在身边', pic: './images/lan.jpg' },
      { name: '本间心铃', text: '一定还会再见的', pic: './images/xinling.png' }
    ]
  }
]

// 首页顶部轮播用的角色（取每个作品的第一位）
export const SPOTLIGHT = WORKS.map(w => ({ ...w.chars[0], work: w.title }))
