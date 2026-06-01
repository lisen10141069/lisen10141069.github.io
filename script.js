const portfolioGroups = [
  "全部作品",
];

const recentSubcategories = [
  "1重点#品牌形象宣传片",
  "2重点#品项产品宣传",
  "3重点#预告视频",
  "4品牌内容视频",
  "5人物形象出场",
  "6开场概念视频",
  "7旅拍类型",
  "8明星预告",
  "9朋友圈节日视频",
];

const previousSubcategories = [];

const subcategoryOrder = new Map(
  [...recentSubcategories, ...previousSubcategories].map((name, index) => [name, index]),
);

const covers = [
  "linear-gradient(135deg, #bfa27a, #4a3d31 48%, #080806)",
  "linear-gradient(135deg, #d1c4aa, #5a5145 46%, #080808)",
  "linear-gradient(135deg, #9c8a70, #302b25 52%, #090908)",
  "linear-gradient(135deg, #c5ad84, #57412e 48%, #0b0907)",
  "linear-gradient(135deg, #a89d8e, #3c3934 48%, #070707)",
  "linear-gradient(135deg, #b89464, #3a2b20 52%, #090806)",
  "linear-gradient(135deg, #8f877a, #2b2a28 48%, #070707)",
  "linear-gradient(135deg, #cab38b, #46372a 50%, #080706)",
];

const portfolioItems = [
  {
    title: "2024心追宣传片",
    cover: "url(\"assets/covers/2024心追宣传片_x264-cover.jpg\")",
    group: "近期精选项目",
    subcategory: "1重点#品牌形象宣传片",
    year: "2024",
    role: "品牌形象片剪辑 / 调色 / 字幕包装 / 成片输出",
    description: "集团品牌形象宣传片，建立医美品牌的专业感、规模感与信任表达，是近期作品集中最核心的品牌主片。",
    tags: ["重点作品", "医美品牌", "品牌形象", "宣传片"],
  },
  {
    title: "时光针",
    cover: "url(\"assets/covers/1时光针#_batch-cover.jpg\")",
    group: "近期精选项目",
    subcategory: "2重点#品项产品宣传",
    year: "2024",
    role: "产品卖点剪辑 / 包装说明 / 多版本输出",
    description: "围绕医美品项卖点和视觉质感组织节奏，适配品牌推广、销售辅助与产品宣发场景。",
    tags: ["重点作品", "产品宣传", "医美品项", "时光针"],
  },
  {
    title: "CC少女眼最终版",
    cover: "url(\"assets/covers/CC少女眼#最终版_batch-cover.jpg\")",
    group: "近期精选项目",
    subcategory: "2重点#品项产品宣传",
    year: "2024",
    role: "剪辑 / 信息结构 / 字幕包装",
    description: "针对眼部品项做产品宣传表达，强化项目信息、情绪节奏和最终成片质感。",
    tags: ["重点作品", "产品视频", "CC少女眼", "字幕包装"],
  },
  {
    title: "MPN 菌群移植",
    cover: "url(\"assets/covers/MPN 菌群移植#16-9_batch-cover.jpg\")",
    group: "近期精选项目",
    subcategory: "2重点#品项产品宣传",
    year: "2024",
    role: "剪辑 / 信息结构 / 字幕包装",
    description: "将专业概念转化为更易理解的产品传播内容，兼顾知识信息、画面节奏与品牌质感。",
    tags: ["重点作品", "产品视频", "信息整理", "医美品项"],
  },
  {
    title: "202510VIC盛典-总亮点预告",
    cover: "url(\"assets/covers/202510VIC盛典-总亮点预告_batch-cover.jpg\")",
    group: "近期精选项目",
    subcategory: "3重点#预告视频",
    year: "2025",
    role: "预告片剪辑 / 节奏设计 / 活动亮点包装",
    description: "面向 VIC 盛典传播的总亮点预告，强化现场规模、活动节奏和关键视觉记忆点。",
    tags: ["重点作品", "预告视频", "VIC盛典", "活动亮点"],
  },
  {
    title: "202403亮点视频预告·上海",
    cover: "url(\"assets/covers/202403亮点视频预告#上海-cover.jpg\")",
    group: "近期精选项目",
    subcategory: "3重点#预告视频",
    year: "2024",
    role: "活动预告剪辑 / 音乐节奏 / 多平台适配",
    description: "上海站活动亮点预告，结合人物、现场氛围与高光片段建立活动期待感。",
    tags: ["重点作品", "活动预告", "上海", "视频号"],
  },
  {
    title: "2025心追大事记",
    cover: "url(\"assets/covers/2025心追大事记#16-9_batch-cover.jpg\")",
    group: "近期精选项目",
    subcategory: "4品牌内容视频",
    year: "2025",
    role: "年度内容剪辑 / 叙事整合 / 声音处理",
    description: "整理年度品牌事件与高光内容，形成适合内部传播和外部展示的品牌记录片。",
    tags: ["品牌内容", "年度回顾", "VCR"],
  },
  {
    title: "2025春日私董宴",
    cover: "url(\"assets/covers/2025春日私董宴-视频号_batch-cover.jpg\")",
    group: "近期精选项目",
    subcategory: "4品牌内容视频",
    year: "2025",
    role: "品牌活动内容剪辑 / 氛围整理 / 视频号输出",
    description: "春日私董宴品牌内容视频，突出活动质感、人物状态和社交传播氛围。",
    tags: ["品牌内容", "私董宴", "视频号"],
  },
  {
    title: "2024销冠法拉利",
    cover: "url(\"assets/covers/2024销冠法拉利_batch-cover.jpg\")",
    group: "近期精选项目",
    subcategory: "4品牌内容视频",
    year: "2024",
    role: "品牌内容剪辑 / 高光整理 / 成片输出",
    description: "围绕销冠事件与品牌激励场景制作高光内容，强化团队荣誉感和传播记忆点。",
    tags: ["品牌内容", "高光片", "团队激励"],
  },
  {
    title: "20026郑总出场",
    cover: "url(\"assets/covers/20026郑总出场#最终版_x264-cover.jpg\")",
    group: "近期精选项目",
    subcategory: "5人物形象出场",
    year: "2026",
    role: "人物出场片 / 氛围剪辑 / 音乐设计",
    description: "为活动现场人物登场制作视觉铺垫，强化人物气场、仪式感与现场记忆点。",
    tags: ["人物形象", "出场视频", "活动现场"],
  },
  {
    title: "2026琨曼总出场",
    cover: "url(\"assets/covers/2026琨曼总出场#_x264-cover.jpg\")",
    group: "近期精选项目",
    subcategory: "5人物形象出场",
    year: "2026",
    role: "人物出场片 / 氛围剪辑 / 音乐设计",
    description: "为活动现场人物登场制作视觉铺垫，强化仪式感和专业形象。",
    tags: ["人物出场", "活动开场", "氛围剪辑"],
  },
  {
    title: "杨总宣传片2025",
    cover: "url(\"assets/covers/杨总宣传片2025#_x264-cover.jpg\")",
    group: "近期精选项目",
    subcategory: "5人物形象出场",
    year: "2025",
    role: "人物形象片剪辑 / 节奏包装 / 成片输出",
    description: "围绕人物出场气质和品牌身份做节奏设计，用于会议、活动和品牌传播场景。",
    tags: ["人物形象", "出场视频", "宣传片"],
  },
  {
    title: "2024惠元开场概念视频",
    group: "近期精选项目",
    subcategory: "6开场概念视频",
    year: "2024",
    role: "开场概念剪辑 / 视觉节奏 / 声音处理",
    description: "用于活动开场的概念视频，承担主题引入、情绪建立和视觉调性统一。",
    tags: ["开场视频", "概念片", "16:9"],
  },
  {
    title: "2026香港行",
    cover: "url(\"assets/covers/2026香港行#视频号_batch-cover.jpg\")",
    group: "近期精选项目",
    subcategory: "7旅拍类型",
    year: "2026",
    role: "旅拍剪辑 / 情绪节奏 / 竖版输出",
    description: "香港行旅拍记录，结合城市空间、人物状态与活动内容，制作适合社媒传播的品牌旅拍。",
    tags: ["重点作品", "旅拍", "视频号", "香港行"],
  },
  {
    title: "2025迪拜美学旅修",
    cover: "url(\"assets/covers/2025迪拜美学旅修-视频号_batch-cover.jpg\")",
    group: "近期精选项目",
    subcategory: "7旅拍类型",
    year: "2025",
    role: "旅拍剪辑 / 情绪节奏 / 竖版输出",
    description: "结合城市、人物和活动记录，制作适合社媒传播的美学旅修内容。",
    tags: ["重点作品", "旅拍", "活动纪实", "视频号"],
  },
  {
    title: "2024彭佳慧预告",
    cover: "url(\"assets/covers/2024彭佳慧预告2分钟#视频号_x264-cover.jpg\")",
    group: "近期精选项目",
    subcategory: "8明星预告",
    year: "2024",
    role: "明星嘉宾预告 / 快剪 / 字幕包装",
    description: "围绕明星嘉宾素材做活动预热，突出人物识别度、节奏感和传播吸引力。",
    tags: ["明星预告", "嘉宾内容", "视频号"],
  },
  {
    title: "38心追仙女节",
    cover: "url(\"assets/covers/38心追仙女节-cover.jpg\")",
    group: "近期精选项目",
    subcategory: "10朋友圈节日视频",
    year: "2024",
    role: "节日短视频 / 社媒包装 / 竖版输出",
    description: "面向朋友圈与视频号发布的节日内容，强调短节奏、女性节日氛围和品牌露出。",
    tags: ["节日视频", "朋友圈", "仙女节"],
  },
  {
    title: "VIC盛典快闪预告",
    group: "近期精选项目",
    subcategory: "快闪预告",
    year: "2025",
    role: "快闪剪辑 / 节奏卡点 / 活动预热",
    description: "短时长快闪预告，突出信息密度和视觉冲击，用于活动前期快速传播。",
    tags: ["快闪", "预告", "活动传播"],
  },
  {
    title: "车载香薰奖品视频",
    cover: "url(\"assets/covers/车载香薰-奖品-cover.jpg\")",
    group: "近期精选项目",
    subcategory: "产品网络素材",
    year: "2024",
    role: "产品素材剪辑 / 社媒版本 / 包装输出",
    description: "用于线上传播的奖品产品素材，强调香薰产品质感呈现和短视频观看效率。",
    tags: ["产品素材", "奖品视频", "香薰"],
  },
  {
    title: "凯诗薇2980卡 2024",
    cover: "url(\"assets/covers/凯诗薇2980卡 2024_batch-cover.jpg\")",
    group: "近期精选项目",
    subcategory: "短视频产品视频",
    year: "2024",
    role: "产品短视频 / 功效表达 / 字幕包装",
    description: "围绕产品卡项做短内容表达，适合信息流、视频号和销售辅助场景。",
    tags: ["重点作品", "产品短视频", "卡项视频"],
  },
  {
    title: "ELLE 非凡女性力量",
    cover: "url(\"assets/covers/ELLE-非凡女性力量#视频号-cover.jpg\")",
    group: "近期精选项目",
    subcategory: "人物短视频",
    year: "2024",
    role: "人物短视频剪辑 / 情绪节奏 / 社媒输出",
    description: "人物向社媒短视频，强调人物状态、节奏和短时长传播记忆点。",
    tags: ["人物短视频", "社媒内容", "情绪剪辑"],
  },
  {
    title: "大零号湾宣传片",
    cover: "url(\"assets/covers/大零号湾_0213#高清_x264-cover.jpg\")",
    group: "过往项目",
    subcategory: "1重点#宣传片",
    year: "2023",
    role: "宣传片剪辑 / 调色 / 声音处理",
    description: "过往商业宣传片代表作品，围绕园区/区域形象进行结构化叙事与视觉呈现。",
    tags: ["重点作品", "过往项目", "宣传片"],
  },
  {
    title: "博深普锐高",
    cover: "url(\"assets/covers/博深普锐高#小码率-cover.jpg\")",
    group: "过往项目",
    subcategory: "1重点#宣传片",
    year: "2023",
    role: "宣传片剪辑 / 素材整理 / 成片输出",
    description: "企业宣传片项目，围绕品牌业务、场景素材和节奏结构完成商业化成片表达。",
    tags: ["重点作品", "过往项目", "宣传片"],
  },
  {
    title: "海融中文完整版",
    cover: "url(\"assets/covers/海融#中文完整版_x264-cover.jpg\")",
    group: "过往项目",
    subcategory: "1重点#宣传片",
    year: "2023",
    role: "宣传片剪辑 / 叙事结构 / 调色协作",
    description: "商业宣传片完整版，强调企业信息、视觉节奏与完整叙事的统一。",
    tags: ["宣传片", "完整版", "过往项目"],
  },
  {
    title: "金桥招商 A版",
    cover: "url(\"assets/covers/金桥招商#A#中文版_x264-cover.jpg\")",
    group: "过往项目",
    subcategory: "1重点#宣传片",
    year: "2023",
    role: "招商宣传片剪辑 / 版本输出 / 节奏整理",
    description: "招商类宣传片版本之一，用于区域、园区或商业招商场景展示。",
    tags: ["招商宣传", "A版", "过往项目"],
  },
  {
    title: "金桥招商 B版",
    cover: "url(\"assets/covers/金桥招商#B#中文版_x264-cover.jpg\")",
    group: "过往项目",
    subcategory: "1重点#宣传片",
    year: "2023",
    role: "招商宣传片剪辑 / 多版本输出 / 成片整理",
    description: "招商类宣传片 B 版，体现多版本剪辑和不同传播口径适配能力。",
    tags: ["招商宣传", "B版", "过往项目"],
  },
  {
    title: "酷乐潮玩完整版",
    cover: "url(\"assets/covers/酷乐潮玩_完整版_1019_x264-cover.jpg\")",
    group: "过往项目",
    subcategory: "1重点#宣传片",
    year: "2022",
    role: "品牌宣传片剪辑 / 节奏设计 / 成片输出",
    description: "潮玩品牌宣传片，强化年轻化视觉节奏、品牌识别和完整内容呈现。",
    tags: ["品牌宣传", "潮玩", "完整版"],
  },
  {
    title: "三棵树2021回顾",
    cover: "url(\"assets/covers/三棵树2021回顾_x264-cover.jpg\")",
    group: "过往项目",
    subcategory: "1重点#宣传片",
    year: "2021",
    role: "年度回顾剪辑 / 素材整合 / 声音处理",
    description: "企业年度回顾类宣传片，将年度事件、品牌成果与情绪段落整合成片。",
    tags: ["年度回顾", "企业宣传", "过往项目"],
  },
  {
    title: "上药康德乐四百人的回答",
    cover: "url(\"assets/covers/上药康德乐#四百人的回答_x264-cover.jpg\")",
    group: "过往项目",
    subcategory: "1重点#宣传片",
    year: "2022",
    role: "企业宣传片剪辑 / 采访整理 / 成片输出",
    description: "以多人采访和企业场景构建品牌叙事，突出组织温度和企业信任感。",
    tags: ["企业宣传", "采访剪辑", "过往项目"],
  },
  {
    title: "上药康德乐中文配音版",
    group: "过往项目",
    subcategory: "1重点#宣传片",
    year: "2022",
    role: "企业宣传片剪辑 / 中文配音版 / 成片输出",
    description: "企业宣传片中文配音版本，兼顾旁白节奏、画面信息与品牌表达。",
    tags: ["企业宣传", "中文配音", "过往项目"],
  },
  {
    title: "协鑫宣传片",
    group: "过往项目",
    subcategory: "1重点#宣传片",
    year: "2022",
    role: "宣传片剪辑 / 视觉节奏 / 成片输出",
    description: "过往商业宣传片项目，围绕企业形象和行业属性组织画面结构。",
    tags: ["宣传片", "企业形象", "过往项目"],
  },
  {
    title: "同方全球人寿 MG拼贴",
    group: "过往项目",
    subcategory: "MG拼贴",
    year: "2022",
    role: "MG拼贴剪辑 / 包装节奏 / 信息可视化",
    description: "以拼贴、图形和节奏包装呈现信息内容，体现动效包装与画面组织能力。",
    tags: ["MG", "包装动效", "信息可视化"],
  },
  {
    title: "港机重工产品篇",
    cover: "url(\"assets/covers/港机重工#中文版-cover.jpg\")",
    group: "过往项目",
    subcategory: "产品篇",
    year: "2021",
    role: "产品片剪辑 / 工业场景整理 / 调色",
    description: "工业产品宣传内容，强调产品结构、应用场景与企业技术实力。",
    tags: ["产品篇", "工业产品", "宣传片"],
  },
  {
    title: "武大靖钟爱色-云霓翠",
    cover: "url(\"assets/covers/武大靖钟爱色-云霓翠_x264-cover.jpg\")",
    group: "过往项目",
    subcategory: "短视频",
    year: "2021",
    role: "短视频剪辑 / 节奏整理 / 调色",
    description: "过往短视频项目，围绕人物、产品色彩与平台传播节奏完成剪辑和调色呈现。",
    tags: ["短视频", "过往项目", "调色"],
  },
  {
    title: "上药康德乐·呐罕",
    cover: "url(\"assets/covers/上药康德乐#呐罕_x264-cover.jpg\")",
    group: "过往项目",
    subcategory: "纪录片微电影",
    year: "2021",
    role: "纪录片剪辑 / 叙事结构 / 声音整理",
    description: "纪录片微电影项目，围绕人物、现场素材与情绪线索建立完整叙事。",
    tags: ["纪录片", "微电影", "叙事剪辑"],
  },
  {
    title: "长安汽车比稿·看见未来",
    cover: "url(\"assets/covers/长安汽车比稿#看见未来_x264-cover.jpg\")",
    group: "过往项目",
    subcategory: "开场视频",
    year: "2021",
    role: "开场视频剪辑 / 概念表达 / 成片输出",
    description: "汽车品牌比稿开场视频，围绕未来感主题进行画面组织、节奏推进和现场视觉呈现。",
    tags: ["开场视频", "汽车品牌", "概念片"],
  },
  {
    title: "三棵树开场视频",
    cover: "url(\"assets/covers/三棵树开场视频_x264-cover.jpg\")",
    group: "过往项目",
    subcategory: "开场视频",
    year: "2021",
    role: "开场视频剪辑 / 活动氛围 / 成片输出",
    description: "企业活动开场类作品，服务现场大屏播放、主题引入和活动氛围建立。",
    tags: ["开场视频", "活动现场", "过往项目"],
  },
].map((item, index) => {
  const priorityMatch = item.subcategory.match(/^(\d+)/);
  const priority = priorityMatch ? Number(priorityMatch[1]) : 99;
  return {
    category: item.subcategory.replace(/^\d+重点#?/, "").replace(/^\d+/, ""),
    cover: covers[index % covers.length],
    priority,
    order: index,
    url: item.url || "#portfolio",
    ...item,
  };
});

function coverFromAsset(fileName) {
  return `url(assets/covers/${encodeURIComponent(fileName)})`;
}

function getYearFromText(text) {
  const match = text.match(/20\d{2}/);
  return match ? match[0] : "2024";
}

function createMainWork({ title, fileName, coverFile, subcategory, role, description, tags = [], url }, index) {
  const priorityMatch = subcategory.match(/^(\d+)/);
  const priority = priorityMatch ? Number(priorityMatch[1]) : 99;
  const category = subcategory.replace(/^\d+重点#?/, "").replace(/^\d+/, "");

  return {
    title,
    cover: coverFile ? coverFromAsset(coverFile) : covers[index % covers.length],
    group: "主要作品",
    subcategory,
    category,
    year: getYearFromText(fileName),
    role: role || `${category}剪辑 / 调色 / 字幕包装 / 成片输出`,
    description:
      description ||
      `来自本地主要作品目录的${category}项目，展示剪辑节奏、画面质感、信息组织与多平台交付能力。`,
    tags: ["主要作品", category, ...tags],
    priority,
    order: index,
    url: url || "#portfolio",
  };
}

const mainPortfolioItems = [
  {
    title: "2024心追宣传片",
    fileName: "2024心追宣传片.mp4",
    coverFile: "2024心追宣传片-cover.png",
    subcategory: "1重点#品牌形象宣传片",
    role: "品牌形象片剪辑 / 调色 / 字幕包装 / 成片输出",
    description: "集团品牌形象宣传片，建立医美品牌的专业感、规模感与信任表达。",
    tags: ["重点作品", "医美品牌", "宣传片"],
    url: "https://www.xinpianchang.com/a13702306?token=PjUWZ37Hej32LlCnl49Bksr&from=UserProfile",
  },
  {
    title: "博深普锐高",
    fileName: "博深普锐高.mp4",
    coverFile: "博深普锐高-cover.png",
    subcategory: "1重点#品牌形象宣传片",
    tags: ["重点作品", "宣传片"],
    url: "https://www.xinpianchang.com/a13702303?token=TLcm72d1F7A4v13RnRN7NN&from=UserProfile",
  },
  {
    title: "金桥招商",
    fileName: "金桥招商.mp4",
    coverFile: "金桥招商-cover.png",
    subcategory: "1重点#品牌形象宣传片",
    tags: ["重点作品", "招商宣传"],
    url: "https://www.xinpianchang.com/a13702319?token=4pjWKB34Zsrh2uMwBnpZrwI&from=UserProfile",
  },
  {
    title: "协鑫能源",
    fileName: "协鑫能源.mp4",
    coverFile: "协鑫能源-cover.png",
    subcategory: "1重点#品牌形象宣传片",
    tags: ["重点作品", "企业形象", "宣传片"],
    url: "https://www.xinpianchang.com/a13702325?token=1TFKv8xzlQy3RyO9vMpR2W&from=UserProfile",
  },
  {
    title: "时光针",
    fileName: "时光针.mp4",
    coverFile: "时光针-cover.png",
    subcategory: "2重点#品项产品宣传",
    role: "产品卖点剪辑 / 包装说明 / 多版本输出",
    description: "围绕医美品项卖点和视觉质感组织节奏，适配品牌推广与产品宣发场景。",
    tags: ["重点作品", "产品宣传", "医美品项"],
    url: "https://www.xinpianchang.com/a13702327?token=166mHRP7eZG2ybJRy1iaftZ&from=UserProfile",
  },
  {
    title: "CC少女眼最终版",
    fileName: "CC少女眼#最终版.mp4",
    coverFile: "CC少女眼#最终版-cover.png",
    subcategory: "2重点#品项产品宣传",
    tags: ["重点作品", "产品视频"],
    url: "https://www.xinpianchang.com/a13702330?token=YFyfo39xWd24sNPFd1n5vEz&from=UserProfile",
  },
  {
    title: "CC少女眼第一版",
    fileName: "CC少女眼#第一版.mp4",
    coverFile: "CC少女眼#第一版-cover.png",
    subcategory: "2重点#品项产品宣传",
    tags: ["重点作品", "产品视频"],
    url: "https://www.xinpianchang.com/a13702328?token=1L56K83Bwzs32pAk663RYJXR&from=UserProfile",
  },
  {
    title: "港机重工中文版",
    fileName: "港机重工#中文版.mp4",
    coverFile: "港机重工#中文版-cover.png",
    subcategory: "2重点#品项产品宣传",
    tags: ["产品篇", "工业产品"],
    url: "https://www.xinpianchang.com/a13702331?token=1koNAG3adc59CG3O72dSDxn&from=UserProfile",
  },
  {
    title: "2024亮点视频预告·上海",
    fileName: "2024亮点视频预告#上海.m4v",
    coverFile: "2024亮点视频预告#上海-cover.png",
    subcategory: "3重点#预告视频",
    role: "活动预告剪辑 / 音乐节奏 / 多平台适配",
    tags: ["重点作品", "活动预告", "上海"],
    url: "https://www.xinpianchang.com/a13702335?token=2feqIW5LynFpd7C62Ou1uY&from=UserProfile",
  },
  {
    title: "2025VIC盛典预告",
    fileName: "202510VIC盛典-总亮点预告.mp4",
    coverFile: "202510VIC盛典-总亮点预告-cover.png",
    subcategory: "3重点#预告视频",
    role: "预告片剪辑 / 节奏设计 / 活动亮点包装",
    tags: ["重点作品", "VIC盛典", "活动亮点"],
    url: "https://www.xinpianchang.com/a13702338?token=QNecq1smVad4vTCsy3P2o5P&from=UserProfile",
  },
  {
    title: "2025心追大事记",
    fileName: "2025心追大事记#.mp4",
    coverFile: "2025心追大事记#-cover.png",
    subcategory: "4品牌内容视频",
    role: "年度内容剪辑 / 叙事整合 / 声音处理",
    tags: ["品牌内容", "年度回顾"],
    url: "https://www.xinpianchang.com/a13702342?token=114fRG1u62DPPaMNs5biht&from=UserProfile",
  },
  {
    title: "ELLE 非凡女性力量",
    fileName: "ELLE-非凡女性力量#视频号.m4v",
    coverFile: "ELLE-非凡女性力量#视频号-cover.png",
    subcategory: "4品牌内容视频",
    tags: ["品牌内容", "人物短视频"],
    url: "https://www.xinpianchang.com/a13702344?token=168MgT39YPC42WwJ7m5o0vH&from=UserProfile",
  },
  {
    title: "凯诗薇2980卡",
    fileName: "凯诗薇2980卡 2024.mp4",
    coverFile: "凯诗薇2980卡 2024-cover.png",
    subcategory: "4品牌内容视频",
    tags: ["品牌内容", "产品短视频"],
    url: "https://www.xinpianchang.com/a13702346?token=3QFBYMvE36eiNOQMkCgA9&from=UserProfile",
  },
  {
    title: "同方全球人寿",
    fileName: "同方全球人寿.mp4",
    coverFile: "同方全球人寿-cover.png",
    subcategory: "4品牌内容视频",
    tags: ["品牌内容", "MG拼贴"],
    url: "https://www.xinpianchang.com/a13702348?token=20TPbF3KfdTE132YsBGdw3B&from=UserProfile",
  },
  {
    title: "长安汽车比稿·看见未来",
    fileName: "长安汽车比稿#看见未来.mp4",
    coverFile: "长安汽车比稿#看见未来-cover.png",
    subcategory: "4品牌内容视频",
    tags: ["品牌内容", "概念片"],
    url: "https://www.xinpianchang.com/a13702350?token=3AR8gZ4sftB2bNeON43t1Zc&from=UserProfile",
  },
  {
    title: "2026郑总出场",
    fileName: "2026郑总出场.mp4",
    coverFile: "2026郑总出场-cover.png",
    subcategory: "5人物形象出场",
    tags: ["人物出场", "活动现场"],
    url: "https://www.xinpianchang.com/a13702383?token=1IZ6bz2oIknF267tH71Bg30f&from=UserProfile",
  },
  {
    title: "2026琨曼总出场",
    fileName: "2026琨曼总出场.mp4",
    coverFile: "2026琨曼总出场-cover.png",
    subcategory: "5人物形象出场",
    tags: ["人物出场", "活动现场"],
    url: "https://www.xinpianchang.com/a13702352?token=llcmx10YDQq3stY101DRehP&from=UserProfile",
  },
  {
    title: "2025杨总宣传片",
    fileName: "杨总宣传片2025#.mp4",
    coverFile: "杨总宣传片2025#-cover.png",
    subcategory: "5人物形象出场",
    tags: ["人物形象", "宣传片"],
    url: "https://www.xinpianchang.com/a13702384?token=1fI7PE41RfcN23yjQa4qqZmZ&from=UserProfile",
  },
  {
    title: "2024惠元开场概念视频",
    fileName: "2024惠元#开观念.mp4",
    coverFile: "2024惠元#开观念-cover.png",
    subcategory: "6开场概念视频",
    tags: ["开场视频", "概念片"],
    url: "https://www.xinpianchang.com/a13702386?token=40IAok3stLrEkFxqMTlyL4&from=UserProfile",
  },
  {
    title: "2026香港行",
    fileName: "2026香港行#视频号_batch.mp4",
    coverFile: "2026香港行#视频号_batch-cover.png",
    subcategory: "7旅拍类型",
    tags: ["旅拍", "视频号"],
    url: "https://www.xinpianchang.com/a13702387?token=3bKdsC2pIg8E4kH2Kp20gyFU&from=UserProfile",
  },
  {
    title: "2024彭佳慧预告",
    fileName: "2024彭佳慧预告2分钟#视频号.mp4",
    coverFile: "2024彭佳慧预告2分钟#视频号-cover.png",
    subcategory: "8明星预告",
    tags: ["明星预告", "嘉宾内容"],
    url: "https://www.xinpianchang.com/a13702389?token=o80BR1g7w9BUye1Y1Emso1&from=UserProfile",
  },
  {
    title: "彭佳慧出场·上海",
    fileName: "彭佳慧出场#上海#02_x264.mp4",
    coverFile: "彭佳慧出场#上海-cover.png",
    subcategory: "8明星预告",
    tags: ["明星预告", "出场视频"],
    url: "https://www.xinpianchang.com/a13702390?token=UAHpN4Gro8p2wITa02bOfhs&from=UserProfile",
  },
  {
    title: "38心追仙女节",
    fileName: "38心追仙女节_x264.mp4",
    coverFile: "38心追仙女节-cover.png",
    subcategory: "9朋友圈节日视频",
    tags: ["节日视频", "朋友圈"],
    url: "https://www.xinpianchang.com/a13702391?token=1tGJEVKEmz4GpE2Ywqwq&from=UserProfile",
  },
].map(createMainWork);

const portfolioGroupsContainer = document.querySelector("#portfolioGroups");
const categoryTabs = document.querySelector("#categoryTabs");
const portfolioGrid = document.querySelector("#portfolioGrid");
const printButton = document.querySelector("#printResume");

const portfolioState = {
  subcategory: "全部作品",
};

function getYearNumber(item) {
  const match = String(item.year || item.title).match(/20\d{2}/);
  return match ? Number(match[0]) : 0;
}

function sortPortfolioItems(items) {
  return [...items].sort((a, b) => {
    return (
      a.priority - b.priority ||
      (subcategoryOrder.get(a.subcategory) ?? 999) - (subcategoryOrder.get(b.subcategory) ?? 999) ||
      a.order - b.order
    );
  });
}

function getVisibleSubcategories() {
  return [...new Set(mainPortfolioItems.map((item) => item.subcategory))].sort((a, b) => {
    const priorityA = Number(a.match(/^(\d+)/)?.[1] || 99);
    const priorityB = Number(b.match(/^(\d+)/)?.[1] || 99);
    return (
      priorityA - priorityB ||
      (subcategoryOrder.get(a) ?? 999) - (subcategoryOrder.get(b) ?? 999) ||
      a.localeCompare(b, "zh-Hans-CN")
    );
  });
}

function getSubcategoryLabel(subcategory) {
  if (subcategory === "全部作品") return "全部作品";
  return subcategory.replace(/^\d+重点#?/, "").replace(/^\d+/, "");
}

function renderGroups() {
  portfolioGroupsContainer.replaceChildren(
    ...portfolioGroups.map((group) => {
      const button = document.createElement("button");
      button.className = "group-tab";
      button.type = "button";
      button.textContent = group;
      button.dataset.group = group;
      button.setAttribute("aria-pressed", group === portfolioState.group ? "true" : "false");
      if (group === portfolioState.group) button.classList.add("is-active");
      return button;
    }),
  );
}

function renderCategories() {
  const categories = ["全部作品", ...getVisibleSubcategories()];
  categoryTabs.replaceChildren(
    ...categories.map((subcategory) => {
      const button = document.createElement("button");
      const isPriority = /^(\d+)重点#/.test(subcategory);
      button.className = `category-tab${isPriority ? " is-priority" : ""}`;
      button.type = "button";
      button.innerHTML = `
        <span>${getSubcategoryLabel(subcategory)}</span>
        ${isPriority ? "<small>重点</small>" : ""}
      `;
      button.dataset.subcategory = subcategory;
      button.setAttribute("aria-pressed", subcategory === portfolioState.subcategory ? "true" : "false");
      if (subcategory === portfolioState.subcategory) button.classList.add("is-active");
      return button;
    }),
  );
}

function createTagList(tags) {
  return tags
    .filter((tag) => !["主要作品", "重点作品"].includes(tag))
    .map((tag) => `<span>${tag}</span>`)
    .join("");
}

function getPortfolioDescription(item) {
  const title = item.title || "";
  const subcategory = item.subcategory || "";
  const category = item.category || "";

  if (title.includes("心追宣传片")) {
    return "以温柔细腻的镜头语言，呈现品牌的美学气质与专业信任感。";
  }
  if (title.includes("博深普锐高")) {
    return "用科技感视觉构建品牌形象，展现企业的创新实力与行业高度。";
  }
  if (title.includes("金桥招商")) {
    return "以城市与产业为叙事核心，呈现区域价值与未来发展想象。";
  }
  if (title.includes("VIC") || title.includes("盛典预告")) {
    return "用高燃节奏与舞台氛围，提前点燃年度盛典的期待感。";
  }
  if (title.includes("心追大事记")) {
    return "以时间为线索，记录品牌一路成长、突破与向上的重要时刻。";
  }
  if (title.includes("琨曼总出场")) {
    return "通过仪式感镜头与节奏铺陈，塑造极具气场的人物登场瞬间。";
  }
  if (title.includes("惠元") || title.includes("开观念")) {
    return "聚焦人物表达与思想力量，让观点在影像中更具感染力。";
  }
  if (title.includes("港机重工")) {
    return "以工业场景与设备细节，展现企业扎实的制造实力与专业底气。";
  }
  if (title.includes("杨总宣传片")) {
    return "从人物气质出发，塑造可信赖、有远见的企业家形象。";
  }
  if (title.includes("彭佳慧出场")) {
    return "放大登场瞬间的光影与情绪，打造令人记住的舞台高光。";
  }
  if (title.includes("彭佳慧")) {
    return "以音乐情绪和舞台画面制造期待，营造沉浸式演出氛围。";
  }
  if (title.includes("38心追仙女节") || title.includes("仙女节")) {
    return "用轻盈明亮的影像风格，记录属于女性的自信、快乐与美好。";
  }
  if (title.includes("ELLE") || title.includes("非凡女性")) {
    return "以真实人物与女性视角，呈现独立、自信与向上的精神力量。";
  }
  if (title.includes("同方全球人寿")) {
    return "用温暖克制的叙事方式，传递责任、守护与长期信任。";
  }
  if (title.includes("香港行")) {
    return "以旅途视角记录城市风景与人文情绪，让画面充满真实记忆感。";
  }
  if (subcategory.includes("人物") || category.includes("人物") || title.includes("出场") || title.includes("形象")) {
    return "以镜头塑造人物气场，让每一次亮相都更具仪式感。";
  }
  if (subcategory.includes("开场")) {
    return "用视觉情绪打开主题，为整场内容建立高级且统一的基调。";
  }
  if (subcategory.includes("旅拍")) {
    return "记录旅途中的风景、人物与情绪，让影像成为真实的记忆切片。";
  }
  if (subcategory.includes("明星")) {
    return "融合舞台、音乐与人物高光，制造更强烈的期待与关注度。";
  }
  if (subcategory.includes("朋友圈") || subcategory.includes("节日")) {
    return "用轻松温暖的视觉表达，记录节日氛围与品牌情绪。";
  }
  if (subcategory.includes("盛典") || subcategory.includes("预告") || category.includes("活动")) {
    return "用节奏、悬念与高光画面，在短时间内建立观看期待。";
  }
  if (subcategory.includes("产品")) {
    return "聚焦产品价值与使用场景，让核心卖点被更直观地感知。";
  }
  if (subcategory.includes("内容")) {
    return "将品牌理念转化为可感知的画面，让传播更自然、更有温度。";
  }
  if (subcategory.includes("品牌")) {
    return "从品牌气质出发，用影像建立认知，让内容更有记忆点。";
  }

  return "从影像气质出发，提炼项目核心情绪，让每支作品形成清晰而克制的表达。";
}

function createPortfolioCard(item) {
  const article = document.createElement("article");
  article.className = "work-card";
  article.innerHTML = `
    <div class="work-cover" style="--cover: ${item.cover}">
      <span class="work-cover-media" aria-hidden="true"></span>
      <span class="work-badge">${item.category}</span>
      <span class="work-year">${item.year}</span>
    </div>
    <div class="work-body">
      <h3>${item.title}</h3>
      <p class="work-folder">${getSubcategoryLabel(item.subcategory)}</p>
      <p class="work-desc">${getPortfolioDescription(item)}</p>
      <a class="primary-button work-link" href="${item.url}" target="_blank" rel="noreferrer">观看作品 ↗</a>
    </div>
  `;
  return article;
}

function getFilteredPortfolio() {
  const filtered =
    portfolioState.subcategory === "全部作品"
      ? mainPortfolioItems
      : mainPortfolioItems.filter((item) => item.subcategory === portfolioState.subcategory);

  return sortPortfolioItems(filtered);
}

function renderPortfolio() {
  portfolioGrid.replaceChildren(...getFilteredPortfolio().map(createPortfolioCard));
}

portfolioGroupsContainer?.addEventListener("click", (event) => {
  const button = event.target.closest(".group-tab");
  if (!button) return;

  portfolioState.group = button.dataset.group;
  portfolioState.subcategory = "全部作品";
  renderGroups();
  renderCategories();
  renderPortfolio();
});

categoryTabs?.addEventListener("click", (event) => {
  const button = event.target.closest(".category-tab");
  if (!button) return;

  portfolioState.subcategory = button.dataset.subcategory;
  renderCategories();
  renderPortfolio();
});

printButton.addEventListener("click", () => {
  window.print();
});

renderCategories();
renderPortfolio();

const screenshotTool = document.querySelector("#screenshotTool");
const openScreenshotToolButton = document.querySelector("#openScreenshotTool");
const closeScreenshotToolButton = document.querySelector("#closeScreenshotTool");
const captureScreenButton = document.querySelector("#captureScreen");
const copyScreenshotButton = document.querySelector("#copyScreenshot");
const downloadScreenshotButton = document.querySelector("#downloadScreenshot");
const copyPromptButton = document.querySelector("#copyPrompt");
const screenshotPrompt = document.querySelector("#screenshotPrompt");
const screenshotPreview = document.querySelector("#screenshotPreview");
const screenshotStatus = document.querySelector("#screenshotStatus");

let screenshotBlob = null;
let screenshotUrl = "";

function setScreenshotStatus(message, tone = "info") {
  screenshotStatus.textContent = message;
  screenshotStatus.dataset.tone = tone;
}

function openScreenshotTool() {
  screenshotTool.hidden = false;
  requestAnimationFrame(() => {
    screenshotTool.classList.add("is-open");
    captureScreenButton.focus();
  });
}

function closeScreenshotTool() {
  screenshotTool.classList.remove("is-open");
  window.setTimeout(() => {
    screenshotTool.hidden = true;
  }, 180);
}

function setScreenshotBlob(blob) {
  if (screenshotUrl) URL.revokeObjectURL(screenshotUrl);

  screenshotBlob = blob;
  screenshotUrl = URL.createObjectURL(blob);

  const image = new Image();
  image.alt = "网页截图预览";
  image.src = screenshotUrl;
  screenshotPreview.replaceChildren(image);

  copyScreenshotButton.disabled = false;
  downloadScreenshotButton.disabled = false;
  setScreenshotStatus("截图完成。现在可以复制图片，再粘贴到任意支持图片的对话框。", "success");
}

async function captureScreen() {
  if (!navigator.mediaDevices?.getDisplayMedia) {
    setScreenshotStatus("当前浏览器不支持屏幕截取，请使用 Chrome、Edge 或 Safari 新版本。", "error");
    return;
  }

  try {
    setScreenshotStatus("请选择要截取的标签页、窗口或屏幕。", "info");

    const stream = await navigator.mediaDevices.getDisplayMedia({
      video: { displaySurface: "browser" },
      audio: false,
    });
    const video = document.createElement("video");
    video.srcObject = stream;
    video.muted = true;
    video.playsInline = true;

    await video.play();
    await new Promise((resolve) => {
      if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) resolve();
      else video.addEventListener("loadeddata", resolve, { once: true });
    });

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext("2d");
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    stream.getTracks().forEach((track) => track.stop());

    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!blob) throw new Error("Canvas export failed");

    setScreenshotBlob(blob);
  } catch (error) {
    setScreenshotStatus(error.name === "NotAllowedError" ? "已取消截图。" : "截图失败，请重新尝试。", "error");
  }
}

async function copyScreenshot() {
  if (!screenshotBlob) return;

  try {
    await navigator.clipboard.write([new ClipboardItem({ [screenshotBlob.type]: screenshotBlob })]);
    setScreenshotStatus("图片已复制。到对话框里按 Ctrl+V 即可添加截图。", "success");
  } catch {
    setScreenshotStatus("浏览器没有开放图片复制权限，已保留预览，可用下载按钮保存后上传。", "error");
  }
}

function downloadScreenshot() {
  if (!screenshotUrl) return;

  const link = document.createElement("a");
  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  link.href = screenshotUrl;
  link.download = `web-screenshot-${timestamp}.png`;
  link.click();
  setScreenshotStatus("截图已下载。", "success");
}

async function copyPrompt() {
  try {
    await navigator.clipboard.writeText(screenshotPrompt.value.trim());
    setScreenshotStatus("提问文字已复制。", "success");
  } catch {
    screenshotPrompt.select();
    setScreenshotStatus("无法自动复制，已选中文字，可手动 Ctrl+C。", "error");
  }
}

openScreenshotToolButton?.addEventListener("click", openScreenshotTool);
closeScreenshotToolButton?.addEventListener("click", closeScreenshotTool);
captureScreenButton?.addEventListener("click", captureScreen);
copyScreenshotButton?.addEventListener("click", copyScreenshot);
downloadScreenshotButton?.addEventListener("click", downloadScreenshot);
copyPromptButton?.addEventListener("click", copyPrompt);

document.addEventListener("keydown", (event) => {
  const isShortcut = event.altKey && event.shiftKey && event.key.toLowerCase() === "s";
  if (!isShortcut) return;

  event.preventDefault();
  openScreenshotTool();
  captureScreen();
});

window.addEventListener("beforeunload", () => {
  if (screenshotUrl) URL.revokeObjectURL(screenshotUrl);
});
