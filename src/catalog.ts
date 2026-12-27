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
      intro: '在浏览器里打开私屿网盘，整理文档和照片。按名称查找文件，再分享给指定成员。',
      screen: bitbitZh,
      alt: '私屿网盘的“我的文件”页列出工作笔记、旅行相册等文件夹，左侧可进入分享管理和远程挂载。',
      notes: [
        ['按名称或路径找文件', '记得文件名的一部分？在当前目录搜索，就能找到子文件夹里的资料。标准版含基础搜索，专业版和旗舰版可选高级文件索引，加快本地查找。'],
        ['分享一份文件', '临时分享可以限定领取次数和有效期，也可以加上提取码。要长期共享，可以给指定成员只读或编辑权限。'],
        ['用链接收文件', '所有版本都支持匿名收件，默认只能上传。开启互看后，拿到链接的人可查看和下载本次收件的文件。要邀请访客编辑单份文本，需旗舰版多人实时协作授权，另发编辑链接。'],
        ['个人使用无需建组织', '没有加入组织时，分享面板里不会出现组织选项。打开“与我共享”，就能看到别人授权给你的文件。'],
        ['按组织或部门授权', '仅限包含此功能的旗舰版套餐。管理员建好组织、添加成员后，你可以把同一份文件分享给整个组织，再单独允许某个部门编辑。'],
        ['用 AnyDoc 将文档转为 Markdown', '专业版和旗舰版的格式插件包含 AnyDoc。转换在浏览器本地完成，文档不会上传给第三方。是否包含格式插件，以实际授权为准。'],
        ['候选版新功能（仅限旗舰版）', '标准版和专业版均不含文件历史版本和多人实时协作。两项功能须在旗舰版授权中逐项列明，互不依赖，也无需创建或加入组织。旧授权不会自动获得新功能，续期也不增加功能。以下预览不代表已正式发布、定价或上架。'],
        ['文件历史版本', '仅适用于本地普通文件。只有文件所有者可以下载或恢复旧版本。文件历史不是回收站，删除文件会一并删除历史版本。'],
        ['多人实时协作', '仅限 Web 文本编辑器。旗舰版站点获授此功能后，有文件编辑权限的普通成员就能同时修改同一份文本，无需管理员身份。直接授权给个人不需要组织。通过组织或部门授予编辑权限，站点还需单独获得“组织与部门共享”授权。'],
      ],
    },
    en: {
      category: 'Personal cloud storage',
      intro: 'Organize files in your browser, find documents or photos by name and share them with others.',
      screen: bitbitEn,
      alt: 'Bitbit’s dark My files view lists folders and documents, with sharing and remote mounts in the sidebar.',
      notes: [
        ['Find a file by name or path', 'Search the current folder and its subfolders with just part of a name. Standard includes basic search. Pro and Ultimate offer optional advanced indexing for faster local searches.'],
        ['Share a file', 'Set an expiry date, limit how often a link can be used or add a code. For ongoing access, give a member permission to read or edit the file.'],
        ['Request files with a link', 'Every edition supports guest uploads. Submissions are private by default. If you allow sharing, anyone with the link can view and download files from that request only. Inviting guests to edit one text file requires a separate link and the Ultimate collaboration option.'],
        ['Use it on your own', 'You won’t see organization options in the share dialog unless you join one. Open “Shared with me” to see the files others have shared with you.'],
        ['Share with an organization or department', 'Only Ultimate plans that include this feature support team sharing. Once an admin adds you to an organization, you can let everyone read a file and give one department edit access.'],
        ['Convert documents to Markdown with AnyDoc', 'Pro and Ultimate plans with format plugins include AnyDoc. Documents are converted locally in your browser and are not sent to third parties.'],
        ['Ultimate-only options in the release candidate', 'Standard and Pro include neither file version history nor real-time collaboration. Each option must be explicitly included in your Ultimate license. Neither requires the other or an organization. Existing licenses do not gain new features automatically or on renewal. This preview is not a release announcement, price quote or store listing.'],
        ['File version history', 'History is limited to regular files stored locally. Only the owner can download or restore earlier versions. This is not a recycle bin: deleting the file also deletes its history.'],
        ['Real-time collaboration', 'Collaboration is limited to the web text editor. If the site’s Ultimate license includes it, any member with edit access to the file can join. No admin role is needed. Direct grants need no organization. Access through an organization or department also requires the separate sharing option.'],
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
