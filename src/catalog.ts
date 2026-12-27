import luneZh from './assets/lune-zh.webp';
import luneEn from './assets/lune-en.webp';
import yunn from './assets/yunn.webp';
import moleZh from './assets/moleapi-zh.webp';
import moleEn from './assets/moleapi-en.webp';
import bitbitZh from './assets/bitbit-zh.webp';
import bitbitEn from './assets/bitbit-en.webp';

export const languages = ['zh', 'en'] as const;
export type Language = (typeof languages)[number];
export const locale = { zh: 'zh-CN', en: 'en' };

export const home = {
  zh: {
    heading: '自托管应用',
    intro: '在自己的服务器上看电影、听音乐、调试 API 和分享文件。',
    description: '探索 CA-X 的自托管应用：月白家庭影视中心、韵声音乐播放器、探径 API 工作台和私屿网盘。',
  },
  en: {
    heading: 'Self-hosted apps',
    intro: 'Watch movies, play music, test APIs and share files on your own server.',
    description: 'Explore self-hosted apps by CA-X: Lune for home cinema, Yunn for music, MoleAPI for testing APIs and Bitbit for files.',
  },
};

type Overview = {
  category: string;
  intro: string;
  screen: ImageMetadata;
  alt: string;
  notes: [title: string, body: string][];
};

export type Product = {
  slug: string;
  name: string;
  chineseName?: string;
  icon: string;
  preview?: boolean;
} & Record<Language, Overview>;

export const products: Product[] = [
  {
    slug: 'lune',
    name: 'Lune',
    chineseName: '月白',
    icon: '/icons/lune.webp',
    zh: {
      category: '家庭影视中心',
      intro: '浏览 NAS 和 Emby 里的电影，也能收看直播。电脑上没看完的那一集，拿起手机接着看。',
      screen: luneZh,
      alt: '月白的片库首页，顶部推荐《静海漫步》，下方按海报浏览太空主题的影片。',
      notes: [
        ['一次搜索，多个片源', '接入自己的媒体库和影视订阅后，输入片名就能跨源查找。打开影片，按需要切换字幕、音轨或画质。'],
        ['每个人都有自己的进度', '家人分别用自己的账号登录，收藏和观看记录互不影响。换一台设备也能从上次暂停的地方继续播放。'],
      ],
    },
    en: {
      category: 'Home cinema',
      intro: 'Browse movies on your NAS or Emby server and watch live TV. Start an episode on your computer and finish it on your phone.',
      screen: luneEn,
      alt: 'The Lune library features a moonwalk above a grid of space films.',
      notes: [
        ['Search across sources', 'Connect your media libraries and video feeds, then search them all by title. Choose subtitles, audio tracks and playback quality as you watch.'],
        ['Pick up where you left off', 'Each person in the household has their own favorites and viewing history. Sign in on another device to resume from the same scene.'],
      ],
    },
  },
  {
    slug: 'yunn',
    name: 'Yunn',
    chineseName: '韵声',
    icon: '/icons/yunn.svg',
    zh: {
      category: '私人音乐播放器',
      intro: '音乐保存在家里的 NAS 上。用手机翻专辑、选一首歌，让客厅的音响来播放。',
      screen: yunn,
      alt: '韵声黑胶唱片室正在播放《Blue Hour》，唱机和专辑封面下方是一排可翻阅的唱片。',
      notes: [
        ['从自己的曲库开始', '在存放音乐的 NAS 或常开电脑上安装 Core。它扫描本地文件，整理专辑。手机和电脑打开网页就能听，收藏和歌单两边都能看到。'],
        ['选歌和播放可以分开', '用耳机听歌时，直接在当前设备上播放就好。想把声音送到客厅，可以在连接音响的电脑上安装 Bridge，再用手机点歌。'],
      ],
    },
    en: {
      category: 'Personal music player',
      intro: 'Keep your music on your home NAS. Browse albums on your phone and play a track through your living room speakers.',
      screen: yunn,
      alt: 'Yunn’s vinyl view in Chinese, showing a turntable, the Blue Hour cover and a row of records.',
      notes: [
        ['Start with your collection', 'Install Core on the NAS or computer that holds your music. It scans your files and organizes albums. Open the web player on your phone or computer to find the same favorites and playlists.'],
        ['Choose where to listen', 'For headphones, play directly on your device. To listen in the living room, add Bridge to the computer connected to your speakers and queue tracks from your phone.'],
      ],
    },
  },
  {
    slug: 'moleapi',
    name: 'MoleAPI',
    chineseName: '探径',
    icon: '/icons/moleapi.png',
    zh: {
      category: 'API 调试与测试工作台',
      intro: '在自己的服务器上管理环境、调试接口、运行测试。只想发一条 HTTP 请求？打开桌面客户端就行。',
      screen: moleZh,
      alt: '探径工作台验证商品列表接口，HTTP 状态码 200 和首件商品状态 ready 两项断言都已通过。',
      notes: [
        ['把请求整理成集合', '在 Web 工作台里切换环境，保存常用请求。除了 HTTP，还能调试 GraphQL、WebSocket 和 gRPC 接口。'],
        ['让响应成为下一步的输入', '从商品列表的 JSON 响应中提取 ID，作为集合变量用来查询商品详情。加上断言，再次运行时就能检查状态码和返回字段。'],
      ],
    },
    en: {
      category: 'API workbench',
      intro: 'Manage environments, debug APIs and run tests on your server. For a quick HTTP request, open the standalone desktop app.',
      screen: moleEn,
      alt: 'MoleAPI reports two passing tests: HTTP status 200 and a first item with the status ready.',
      notes: [
        ['Organize related requests', 'Save requests in collections and switch environments in the web workbench. Test GraphQL, WebSocket and gRPC alongside HTTP.'],
        ['Reuse a response', 'Extract an item ID from a JSON response and use it as a collection variable in the next request. Add assertions to check the status code and response fields on each run.'],
      ],
    },
  },
  {
    slug: 'bitbit',
    name: 'Bitbit',
    chineseName: '私屿',
    icon: '/icons/bitbit.webp',
    preview: true,
    zh: {
      category: '个人网盘',
      intro: '用浏览器打开私屿网盘，整理文档和照片。按名称找到文件，就能分享给别人。',
      screen: bitbitZh,
      alt: '私屿网盘的“我的文件”页列出工作笔记、旅行相册等文件夹，左侧可进入分享管理和远程挂载。',
      notes: [
        ['按名称查找文件', '新建文件夹，上传相册和项目资料，也可以直接新建文本。记得文件名却忘了放在哪儿？搜索栏可以同时查找文件和文件夹。'],
        ['查看分享记录', '别人分享给你的文件都在“与我共享”里。要查看自己分享过哪些文件，打开侧栏的“分享管理”。'],
      ],
    },
    en: {
      category: 'Personal cloud storage',
      intro: 'Organize files in your browser, find documents or photos by name and share them with others.',
      screen: bitbitEn,
      alt: 'Bitbit’s dark My files view lists folders and documents, with sharing and remote mounts in the sidebar.',
      notes: [
        ['Find a file by name', 'Create folders, upload photos and project files, or start a new text file. If you forget where something lives, search across both files and folders.'],
        ['Keep track of shares', 'Open “Shared with me” to see files others have sent you. Choose “My shares” in the sidebar to review what you’ve shared.'],
      ],
    },
  },
];

export function productName(product: Product, lang: Language) {
  return lang === 'zh' && product.chineseName ? `${product.chineseName} ${product.name}` : product.name;
}

export function pathFor(lang: Language, product?: Product) {
  return (lang === 'en' ? '/en/' : '/') + (product ? `${product.slug}/` : '');
}

export function website(product: Product, lang: Language) {
  return `https://ca-x.github.io/${product.slug}-web/${lang === 'en' ? 'en/' : ''}`;
}

export const pages = languages.flatMap((lang) =>
  [undefined, ...products].map((product) => ({ lang, product, path: pathFor(lang, product) })),
);
