import anserZh from './assets/anser-zh.webp';
import anserEn from './assets/anser-en.webp';
import luneZh from './assets/lune-zh.webp';
import luneEn from './assets/lune-en.webp';
import yunn from './assets/yunn.webp';
import moleZh from './assets/moleapi-zh.webp';
import moleEn from './assets/moleapi-en.webp';
import bitbitZh from './assets/bitbit-zh.webp';
import bitbitEn from './assets/bitbit-en.webp';
import minghubZh from './assets/minghub-zh.webp';
import minghubEn from './assets/minghub-en.webp';

export const languages = ['zh', 'en'] as const;
export type Language = (typeof languages)[number];
export const locale = { zh: 'zh-CN', en: 'en' };

export const home = {
  zh: {
    heading: '自托管应用',
    intro: '用自己的服务器看电影、听音乐、调试 API、分享文件、接收通知，也能从外地连回家里的设备。',
    description: '探索 CA-X 的自托管应用：月白家庭影视中心、韵声音乐播放器、探径 API 工作台、私屿网盘、鸣枢异地组网控制台和雁字通知中心。',
  },
  en: {
    heading: 'Self-hosted apps',
    intro: 'Watch movies, play music, test APIs, share files and receive alerts on your own server. Connect to your home devices while you’re away.',
    description: 'Explore self-hosted apps by CA-X: Lune for home cinema, Yunn for music, MoleAPI for testing APIs, Bitbit for files, MingHub for private networks and Anser for notifications.',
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
        ['旗舰版可选功能', '标准版和专业版均不含文件历史版本和多人实时协作。两项功能须在旗舰版授权中逐项列明，互不依赖，也无需创建或加入组织。旧授权不会自动获得新功能，续期也不增加功能。购买前请确认所选套餐包含你需要的功能。'],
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
        ['Optional features for Ultimate', 'Standard and Pro include neither file version history nor real-time collaboration. Each option must be explicitly included in your Ultimate license. Neither requires the other or an organization. Existing licenses do not gain new features automatically or on renewal. Before buying, check that your plan includes the features you need.'],
        ['File version history', 'History is limited to regular files stored locally. Only the owner can download or restore earlier versions. This is not a recycle bin: deleting the file also deletes its history.'],
        ['Real-time collaboration', 'Collaboration is limited to the web text editor. If the site’s Ultimate license includes it, any member with edit access to the file can join. No admin role is needed. Direct grants need no organization. Access through an organization or department also requires the separate sharing option.'],
      ],
    },
  },
  {
    slug: 'minghub',
    name: 'MingHub',
    chineseName: '鸣枢',
    icon: '/icons/minghub.webp',
    zh: {
      category: 'EasyTier 异地组网控制台',
      intro: '出门在外，用笔记本访问家里的 NAS。在鸣枢里把两台设备加入同一个虚拟网络，打开鸣台就能看到连接状态和虚拟 IP。',
      screen: minghubZh,
      alt: '鸣枢终端看板展示 Studio-01 的 CPU、内存、磁盘和网络流量，下方列出网络中的设备。',
      notes: [
        ['接入第一台设备', '在 Linux 主机上部署鸣枢，创建网络并生成接入链接。用鸣台打开链接，在控制台核对机器 ID 后批准接入。没有桌面的服务器可以用 ming-cli。'],
        ['查看连接和负载', '在鸣台查看延迟和连接路径。设备无法直连时，鸣枢可通过内置中继转发。实时负载上报默认关闭，在鸣台开启后，就能在终端看板按 CPU 占用排序，找出最忙的电脑。'],
        ['唤醒家里的电脑', '专业版和旗舰版管理员可安装 Wake-on-LAN 插件。选一台与目标电脑在同一局域网的在线设备，代发唤醒包。目标电脑需支持并开启网络唤醒。'],
        ['用 Ming Agent 分派任务', '在网页输入 @ 选择设备，发送文本任务。选用鸣枢 AI 时，客户端无需填写模型密钥。Ming Agent 默认关闭，仅限包含此功能的专业版或旗舰版。各设备需登录同一账号，在同一虚拟网络中保持在线，并在鸣台允许本次会话交互。'],
      ],
    },
    en: {
      category: 'EasyTier network console',
      intro: 'Reach your home NAS from a laptop while you’re away. Add both devices to the same virtual network in MingHub, then open the Ming client to check the connection and virtual IP.',
      screen: minghubEn,
      alt: 'The MingHub device board shows CPU, memory, disk and network activity for Studio-01 above a list of devices on the network.',
      notes: [
        ['Connect your first device', 'Run MingHub on a Linux host, create a network and generate a join link. Open it in Ming, check the machine ID in the console and approve the device. Use ming-cli on a server without a desktop.'],
        ['Check connections and load', 'Ming shows latency and the connection route. If devices can’t connect directly, MingHub can relay traffic. To find the busiest machine, enable live metrics in Ming and sort the device board by CPU usage. Reporting is off by default.'],
        ['Wake a computer at home', 'Professional and Ultimate administrators can install the Wake-on-LAN plugin. Choose an online device on the same LAN to send the wake packet. The target computer must support Wake-on-LAN and have it enabled.'],
        ['Delegate tasks with Ming Agent', 'Type @ in the web console to pick a device and send a text task. With MingHub AI, you don’t need a model API key on the client. Ming Agent is off by default and requires a Professional or Ultimate license that includes it. Devices must be online on the same account and virtual network. Allow the session in Ming on each device.'],
      ],
    },
  },
  {
    slug: 'anser-app',
    name: 'Anser',
    chineseName: '雁字',
    icon: '/icons/anser.webp',
    zh: {
      category: '通知中心',
      intro: '让备份脚本和构建任务通过同一个 API 发送通知。日常报告放进个人收件箱，失败告警发到手机和团队群。',
      screen: anserZh,
      alt: '雁字的投递总览显示四条成功记录，包括夜间备份、服务检查和版本构建。',
      notes: [
        ['按主题分发通知', '为备份和构建设置不同的主题。通过路由选择收件人、已配对的客户端或飞书、Telegram 和邮件等渠道。换了渠道，发送通知的脚本不用改。'],
        ['追踪每次投递', '没有收到预期的通知？在投递记录里查看各个渠道的结果，再从总览检查排队、重试和死信数量。'],
        ['把任务交给 AI', '为不同的 AI 助手创建独立收件箱。分派任务时选择助手，助手通过 API 或 MCP 获取任务。'],
      ],
    },
    en: {
      category: 'Notification hub',
      intro: 'Send backup and build notifications through one API. Keep routine reports in your inbox and send failures to your phone and team chat.',
      screen: anserEn,
      alt: 'The Anser delivery overview shows four successful deliveries, including a nightly backup, service checks and a release build.',
      notes: [
        ['Route alerts by topic', 'Give backups and builds separate topics. Route messages to people, paired devices or channels such as Feishu, Telegram and email. Switch channels without editing your scripts.'],
        ['Trace a delivery', 'Missing an alert? Check delivery history for the result on each channel. The overview shows queued messages, retries and dead letters.'],
        ['Assign tasks to AI assistants', 'Give each assistant its own inbox. Choose an assistant when assigning a task. It can retrieve the task through the API or MCP.'],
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
  if (product.slug === 'anser-app') return `/anser/?lang=${locale[lang]}`;
  return `/${product.slug}-web${pathFor(lang)}`;
}

export const pages = languages.flatMap((lang) =>
  [undefined, ...products].map((product) => ({ lang, product, path: pathFor(lang, product) })),
);
