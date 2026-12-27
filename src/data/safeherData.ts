import type {
  AppNotification,
  EmergencyContact,
  GuidePrinciple,
  MapPinItem,
  ReportCategory,
  ReportTimeRange,
  RouteOption,
  ScenarioItem,
} from '../types';

export const IMAGES = {
  heroWalkPastel:
    'https://lh3.googleusercontent.com/aida/ALJJyrAcOID6XNEoQnFNCXWm3PT-izv520X4GYB7kM-_UvQmlvJas5ZeRi33wezPjsRAk0xR7AkYOfTvyGSW-rtTbC0PZmd2ui8G_MBXJiXMayiKOXqdgXNf1bbZzJGO3GKhiC3VUEAxMWjnpRnbXJfYQsgMAravU2xiIRKQg5YNEeSBIXj-z0GUlA1_Fgi6n0aIJhPC0f9aUodjE__4JhrLXQZtIpNu71y2lIaeRm1ts7oNN_XcOHg793nQ-w',
  safetyMapBase:
    'https://lh3.googleusercontent.com/aida/ALJJyrB_z8xlSYZW_QViRIr69T_gO2Acb82NAZ9C0XCF5z_ELQWCgxu39dH-J0RoR9MQBoiqHanfrCxamBfCCAr_wH5tkJtzDSOgABwnj2ON5tlFWKka1xY9bApM5ZwojexvvZ0ajV7rFt1pQt2kZWzFWu5H33R3j208CU-0J3UiHsgVNTPjmB8DyMBLVvHUBJ-VOZ-9NCb-KzHo0HxIycZU3b5ZUTog0HxzTolz8cHjwASsiOEDFQ9s9mOc',
  scenarioNightWalk:
    'https://lh3.googleusercontent.com/aida/ALJJyrD9ZC8NYqFBSgrjLsMnG60QPPEA3GPd0aBl-EMsT0eM3d4SbhX9dubKLxlWCaGb0En3LJWF5JR3-HscQkNqXrY3Jvo1WixKF0CpreuE8d51DFP84bIiEu2X8Dyt6BnPLiy2jFUEJL-ZQ_IplcNMtA-TEZb51g1X77aVqzBMxG44800op_-cyHHstTAHmNDI3R_Y6zTQ3_sZTMNiY9LI7HXBc3WUIcRPtBtV0Sywzb0nIIIYI5IlrepXUt4VQw',
  guideBystander:
    'https://lh3.googleusercontent.com/aida/ALJJyrCQc6LxpuAEsPPUzpY2tsUUssH1QfoavjcjykCsfCPxvWYzXm-4olkwn8j_9VVkiDu7K7JNaBv0sfaQV3sfyHfMvrSElI82myq4RJpVOx1li0fk0sEOKWTKg4RJ1zkVIQye49ddDs22piNuS5e7X5NXn2ZvtEfDeb5uEkdYKu6ZnbUeZmZB5tEdzmnBlzIJtKc6ct3wQZ5GgIobAPJj90Uqg2Y7LhWEwvjQOCEkI52Ustsp7Fx8CxVZ',
} as const;

export const HOME_MAP_PINS: MapPinItem[] = [
  {
    id: 'home-cctv',
    title: '此處設有監視器與明亮路燈',
    meta: '5分鐘前確認',
    address: '捷運忠孝復興站 2 號出口旁',
    query: '捷運忠孝復興站2號出口',
    layer: 'cctv',
    icon: 'videocam',
    badgeText: '監視器',
    tone: 'secondary',
    positionClass: 'left-8 top-8',
  },
  {
    id: 'home-store',
    title: '便利商店 24H 安心庇護點',
    meta: '距離 120m',
    address: '台北市大安區復興南路一段',
    query: '捷運忠孝復興站 便利商店',
    layer: 'store',
    icon: 'storefront',
    badgeText: '庇護點',
    tone: 'secondary',
    positionClass: 'right-8 bottom-14',
  },
  {
    id: 'home-alert',
    title: '巷弄路燈閃爍・照明不足',
    meta: '2小時前回報',
    address: '台北市大安區忠孝東路四段49巷口',
    query: '台北市大安區忠孝東路四段49巷',
    layer: 'alert',
    icon: 'priority_high',
    badgeText: '照明不足',
    tone: 'error',
    positionClass: 'right-14 top-7',
  },
];

export const MAP_PINS_LIST: MapPinItem[] = [
  {
    id: 'pin-1',
    title: '捷運忠孝復興站 2 號出口',
    meta: '照明修復完成・12 位夥伴確認',
    address: '台北市大安區忠孝東路四段',
    query: '捷運忠孝復興站2號出口',
    layer: 'light',
    icon: 'lightbulb',
    badgeText: '照明充足',
    tone: 'primary',
    positionClass: 'left-44 top-20',
  },
  {
    id: 'pin-2',
    title: '路口監視器運作正常',
    meta: '覆蓋主幹道・5分鐘前更新',
    address: '台北市大安區大安路一段路口',
    query: '台北市大安區大安路一段',
    layer: 'cctv',
    icon: 'videocam',
    badgeText: '監視器',
    tone: 'secondary',
    positionClass: 'left-24 top-24',
  },
  {
    id: 'pin-3',
    title: '24H 便利商店庇護點',
    meta: '距離安心路線 20m・可隨時入內求助',
    address: '台北市大安區大安路一段 51 巷附近',
    query: '台北市大安區大安路一段 便利商店',
    layer: 'store',
    icon: 'storefront',
    badgeText: '庇護點',
    tone: 'secondary',
    positionClass: 'right-20 top-28',
  },
  {
    id: 'pin-4',
    title: '49巷口・照明不足熱點',
    meta: '2小時前匿名回報・已為您自動避開',
    address: '台北市大安區忠孝東路四段49巷',
    query: '台北市大安區忠孝東路四段49巷',
    layer: 'alert',
    icon: 'priority_high',
    badgeText: '避開熱點',
    tone: 'error',
    positionClass: 'right-24 bottom-20',
  },
  {
    id: 'pin-5',
    title: '主幹道 LED 照明路段',
    meta: '96% 夥伴安心評價',
    address: '台北市大安區復興南路一段主幹道',
    query: '台北市大安區復興南路一段',
    layer: 'light',
    icon: 'lightbulb',
    badgeText: '照明充足',
    tone: 'primary',
    positionClass: '',
  },
];

export const ROUTE_OPTIONS: RouteOption[] = [
  {
    id: 'safe',
    badgeText: '安心推薦',
    badgeTone: 'primary',
    title: '大安路安心路線',
    meta: '12 分鐘 · 850m',
    description: '沿途照明覆蓋 96%，經過 6 支監視器與 2 處 24H 便利商店庇護點。',
    waypoint: '台北市大安區大安路一段',
    fallbackDestination: '台北市大安區大安路一段49巷',
  },
  {
    id: 'shortcut',
    badgeText: '1 處提醒',
    badgeTone: 'error',
    title: '49 巷捷徑路線',
    meta: '9 分鐘 · 680m',
    description: '距離較短，但行經 49 巷口（2小時前有夥伴回報路燈閃爍）。',
    waypoint: '台北市大安區忠孝東路四段49巷',
    fallbackDestination: '台北市大安區忠孝東路四段49巷',
  },
];

export const REPORT_CATEGORIES: {
  id: ReportCategory;
  description: string;
  icon: string;
  iconBgClass: string;
  iconTextClass: string;
}[] = [
  {
    id: '照明不足',
    description: '路燈熄滅或視線昏暗',
    icon: 'lightbulb',
    iconBgClass: 'bg-surface-bright',
    iconTextClass: 'text-primary',
  },
  {
    id: '可疑逗留',
    description: '跟蹤或異常徘徊行為',
    icon: 'visibility',
    iconBgClass: 'bg-blush-soft',
    iconTextClass: 'text-error',
  },
  {
    id: '設備異常',
    description: '監視器或求救鈴損壞',
    icon: 'videocam_off',
    iconBgClass: 'bg-lavender-soft',
    iconTextClass: 'text-secondary',
  },
  {
    id: '環境死角',
    description: '施工遮蔽或人煙稀少',
    icon: 'warning',
    iconBgClass: 'bg-sunny-soft',
    iconTextClass: 'text-on-tertiary-container',
  },
];

export const REPORT_TIME_RANGES: ReportTimeRange[] = [
  '剛剛發生',
  '1小時內',
  '夜間常見狀況',
];

export const PRESET_REPORT_LOCATIONS = [
  '忠孝東路四段 49 巷口',
  '捷運忠孝復興站 2 號出口巷內',
  '大安路一段 51 巷轉角',
  '復興南路一段人行地下道口',
];

export const SCENARIOS: ScenarioItem[] = [
  {
    id: 'night-walk',
    topicLabel: '夜間返家',
    badgeText: '情境一・夜間步行',
    timeLabel: '22:30',
    question: '察覺後方有人保持距離尾隨超過兩個街口，此時該如何應對？',
    description: '前方 50 公尺處有一間營業中的 24 小時便利商店，右側則是一條通往住宅區的安靜小巷。',
    imageUrl: IMAGES.scenarioNightWalk,
    imageAlt: '夜間街道步行前往明亮便利商店的插畫',
    choices: [
      {
        id: 'nw-1',
        icon: 'storefront',
        iconBgClass: 'bg-surface-bright',
        iconTextClass: 'text-primary',
        label: '走進前方 24H 便利商店暫留觀察，並聯繫親友',
        adviceTitle: '推薦做法：移動至明亮開放空間',
        adviceBody:
          '優先走進有店員與監視器的 24H 便利商店暫留觀察，並開啟 SafeHer 分享即時位置給親友，避免獨自進入暗巷。',
        recommended: true,
      },
      {
        id: 'nw-2',
        icon: 'directions_run',
        iconBgClass: 'bg-lavender-soft',
        iconTextClass: 'text-secondary',
        label: '加快腳步跑進右側小巷，試圖抄捷徑擺脫對方',
        adviceTitle: '留意風險：避免進入視線死角',
        adviceBody:
          '跑進安靜暗巷可能因照明不足與缺乏旁人協助而增加風險，建議改往主幹道或明亮店家移動。',
      },
      {
        id: 'nw-3',
        icon: 'record_voice_over',
        iconBgClass: 'bg-blush-soft',
        iconTextClass: 'text-error',
        label: '停在原地轉身大聲質問對方為何跟著自己',
        adviceTitle: '留意風險：避免正面衝突',
        adviceBody:
          '在人煙稀少的路段直接停下回頭質問，可能激怒對方或拉近距離；保持安全距離並尋求公共場所協助更為穩妥。',
      },
    ],
  },
  {
    id: 'transit-harassment',
    topicLabel: '搭車遇騷擾',
    badgeText: '情境二・大眾運輸',
    timeLabel: '21:15',
    question: '在夜間捷運車廂內感覺鄰座乘客刻意靠近、令人不適，該怎麼做？',
    description: '距離下一站還有 2 分鐘，車廂中段仍有其他乘客與對講機設備。',
    imageUrl: IMAGES.guideBystander,
    imageAlt: '在公共空間中彼此陪伴守護的插畫',
    choices: [
      {
        id: 'th-1',
        icon: 'directions_walk',
        iconBgClass: 'bg-surface-bright',
        iconTextClass: 'text-primary',
        label: '起身移動至其他車廂或靠近緊急對講機處，必要時通知站務',
        adviceTitle: '推薦做法：迅速拉開距離並尋求人員協助',
        adviceBody:
          '立即往人多明亮的車廂或車門對講機旁移動，記下車廂編號；若對方持續跟隨，下車後請立刻向站務人員或保全求助。',
        recommended: true,
      },
      {
        id: 'th-2',
        icon: 'smartphone',
        iconBgClass: 'bg-lavender-soft',
        iconTextClass: 'text-secondary',
        label: '低頭滑手機假裝沒事，繼續留在原座位忍耐到站',
        adviceTitle: '留意風險：勿讓自己受限於狹窄座位',
        adviceBody:
          '若持續留在角落座位可能錯失移動時機；察覺不適時，相信自己的直覺並主動離開現場是首要保護原則。',
      },
      {
        id: 'th-3',
        icon: 'record_voice_over',
        iconBgClass: 'bg-blush-soft',
        iconTextClass: 'text-error',
        label: '獨自與對方爭執並要求對方出示證件',
        adviceTitle: '留意風險：避免單獨升級衝突',
        adviceBody:
          '在密閉車廂內與對方單獨對峙可能危及人身安全；若需發聲制止，可同時面向周圍乘客清楚求助並按壓對講機。',
      },
    ],
  },
  {
    id: 'elevator-alone',
    topicLabel: '電梯獨處',
    badgeText: '情境三・社區大樓',
    timeLabel: '23:10',
    question: '深夜返家準備搭電梯時，陌生男子緊跟進入且眼神閃爍，該如何處理？',
    description: '管理室就在大廳門口不遠處，電梯門尚未完全關閉。',
    imageUrl: IMAGES.heroWalkPastel,
    imageAlt: '在明亮空間保持警覺並安心返家的插畫',
    choices: [
      {
        id: 'ea-1',
        icon: 'sensor_door',
        iconBgClass: 'bg-surface-bright',
        iconTextClass: 'text-primary',
        label: '假裝忘記拿東西自然走出電梯，回到明亮大廳或管理室',
        adviceTitle: '推薦做法：不勉強共乘密閉空間',
        adviceBody:
          '順勢說「不好意思我忘了拿信件」立即退出電梯，並靠近管理室或大廳監視器區域等待下一班，無須擔心顯得失禮。',
        recommended: true,
      },
      {
        id: 'ea-2',
        icon: 'dialpad',
        iconBgClass: 'bg-lavender-soft',
        iconTextClass: 'text-secondary',
        label: '背對對方站在角落，快速按住關門鍵直接上樓',
        adviceTitle: '留意風險：背對與密閉空間減少反應時間',
        adviceBody:
          '背對陌生人容易忽略對方動態，且直接按下住家樓層會暴露居住資訊；若已在電梯內，建議背靠控制面板並按鄰近樓層先下。',
      },
      {
        id: 'ea-3',
        icon: 'home',
        iconBgClass: 'bg-blush-soft',
        iconTextClass: 'text-error',
        label: '照常按下自家樓層，等對方走出後再走',
        adviceTitle: '留意風險：避免暴露個人住家樓層',
        adviceBody:
          '讓陌生人得知居住樓層可能造成後續風險；安全第一，可先退回大廳或在大廳假裝接聽電話。',
      },
    ],
  },
  {
    id: 'parking-lot',
    topicLabel: '更多…',
    badgeText: '情境四・地下停車場',
    timeLabel: '22:45',
    question: '在燈光較暗的地下停車場取車時，發現車旁停著一輛引擎發動且拉下窗戶的可疑車輛。',
    description: '距離出口繳費處與保全崗亭僅約 30 公尺。',
    imageUrl: IMAGES.scenarioNightWalk,
    imageAlt: '前往明亮安全處確認周遭環境的插畫',
    choices: [
      {
        id: 'pl-1',
        icon: 'support_agent',
        iconBgClass: 'bg-surface-bright',
        iconTextClass: 'text-primary',
        label: '暫緩靠近車輛，折返管理亭請保全陪同前往',
        adviceTitle: '推薦做法：先確認安全再取車',
        adviceBody:
          '不直接走到車門邊開鎖，先退回燈光明亮處或管理亭請求陪同，同時可透過手機記下可疑車號備查。',
        recommended: true,
      },
      {
        id: 'pl-2',
        icon: 'key',
        iconBgClass: 'bg-lavender-soft',
        iconTextClass: 'text-secondary',
        label: '低頭快跑過去開門，邊跑邊找車鑰匙',
        adviceTitle: '留意風險：尋找鑰匙會分心且拉長停滯時間',
        adviceBody:
          '在車門前低頭找鑰匙容易處於毫無防備的狀態；日常建議離開大樓前就先備好鑰匙，遇異常更應先折返求助。',
      },
      {
        id: 'pl-3',
        icon: 'visibility',
        iconBgClass: 'bg-blush-soft',
        iconTextClass: 'text-error',
        label: '走近車窗往內確認車上人數與狀況',
        adviceTitle: '留意風險：切勿主動靠近不明車輛',
        adviceBody:
          '靠近發動中的可疑車輛可能面臨突發危險，務必保持足夠安全距離並尋求場域管理人員協助。',
      },
    ],
  },
];

export const GUIDE_PRINCIPLES: GuidePrinciple[] = [
  {
    id: 'distract',
    title: '分散注意力',
    summary: '假裝問路或認出熟人，自然打斷當下緊繃情境。',
    detail:
      '不需要直接對抗騷擾者，透過生活化的問句或動作轉移雙方焦點，讓當事人有機會趁隙離開現場或調整站位。',
    phraseTitle: '直接關心・自然搭話',
    phraseBody:
      '「請問這班公車有到捷運站嗎？」或「好久不見，我們一起走吧！」用日常對話自然切入，幫對方拉開與騷擾者的距離。',
    icon: 'forum',
    iconBgClass: 'bg-surface-bright',
    iconTextClass: 'text-primary',
  },
  {
    id: 'direct',
    title: '直接陪伴',
    summary: '主動靠近詢問是否需要同行或協助離開現場。',
    detail:
      '在確認自身安全的情況下，走近當事人並保持冷靜、溫和且尊重的語氣，先確認對方的意願與需求再採取下一步。',
    phraseTitle: '直接介入・確認需求',
    phraseBody:
      '走近當事人並保持平和語氣詢問：「你還好嗎？需要我陪你走到前面嗎？」將注意力放在受助者而非對方身上。',
    icon: 'volunteer_activism',
    iconBgClass: 'bg-lavender-soft',
    iconTextClass: 'text-secondary',
  },
  {
    id: 'delegate',
    title: '尋求協助',
    summary: '聯繫站務人員、店家或警政單位共同處理。',
    detail:
      '當你不確定如何單獨介入，或情境已有升高風險時，善用現場的站務員、超商店員、保全或撥打 110／113 請求專業支援。',
    phraseTitle: '尋求外援・串聯現場人員',
    phraseBody:
      '立即通知車長、站務人員、超商店員或保全協助，必要時撥打 110 或 113，讓專業人力接手處理。',
    icon: 'support_agent',
    iconBgClass: 'bg-mint-soft',
    iconTextClass: 'text-primary',
  },
  {
    id: 'document',
    title: '記錄證據',
    summary: '記下時間地點與特徵，提供當事人後續報案參考。',
    detail:
      '保持安全距離記錄車廂編號、時間、地點及外觀特徵。完成後應尊重當事人意願交付紀錄，切勿在網路上公開散布。',
    phraseTitle: '記錄證據・尊重當事人意願',
    phraseBody:
      '在安全距離下紀錄時間、地點與車廂編號，事後詢問當事人是否需要影像佐證，切勿未經同意公開散布畫面。',
    icon: 'fact_check',
    iconBgClass: 'bg-blush-soft',
    iconTextClass: 'text-error',
  },
];

export const DATA_CENTER_BREAKDOWN = [
  { label: '照明不足', percent: 48, barClass: 'bg-primary', textClass: 'text-primary' },
  {
    label: '監視器／設備異常',
    percent: 26,
    barClass: 'bg-secondary',
    textClass: 'text-secondary',
  },
  {
    label: '環境死角與施工遮蔽',
    percent: 18,
    barClass: 'bg-tertiary',
    textClass: 'text-tertiary',
  },
  { label: '可疑逗留行為', percent: 8, barClass: 'bg-error', textClass: 'text-error' },
];

export const DATA_CENTER_IMPROVEMENTS = [
  {
    place: '忠孝復興站 2號出口',
    detail: '已增設 3 盞 LED 感應路燈',
    status: '已完成',
    badgeClass: 'bg-mint-soft text-primary',
  },
  {
    place: '大安路一段 49 巷口',
    detail: '已通報工務單位排程檢修',
    status: '處理中',
    badgeClass: 'bg-sunny-soft text-on-tertiary-container',
  },
];

export const DEFAULT_CONTACTS: EmergencyContact[] = [
  { id: 'c-1', name: '媽媽', relation: '家人' },
  { id: 'c-2', name: '小晴', relation: '信任好友' },
];

export const DEFAULT_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'n-1',
    title: '忠孝復興站 2號出口照明修復完成',
    detail: '已有 12 位夥伴確認該路段夜間能見度良好。',
    time: '15分鐘前',
    read: false,
    targetPage: 'map',
  },
  {
    id: 'n-2',
    title: '49 巷口照明不足提醒',
    detail: '2小時前有夥伴匿名回報路燈閃爍，建議改走大安路安心路線。',
    time: '2小時前',
    read: false,
    targetPage: 'data',
  },
];

export const SAFETY_TIPS = [
  {
    id: 'tip-taxi',
    icon: 'local_taxi',
    iconBgClass: 'bg-lavender-soft',
    iconTextClass: 'text-secondary',
    title: '夜間搭車前確認 3 步驟',
    subtitle: '3 分鐘閱讀・核對車牌與分享行程',
    content:
      '1. 上車前核對車牌號碼與駕駛資訊。\n2. 打開 SafeHer 或叫車軟體分享即時行程給信任親友。\n3. 盡量選擇後座右側入座，沿途留意路線是否與導航一致。',
  },
  {
    id: 'tip-store',
    icon: 'storefront',
    iconBgClass: 'bg-mint-soft',
    iconTextClass: 'text-primary',
    title: '善用 24H 便利商店求助',
    subtitle: '2 分鐘閱讀・安全庇護與等待親友',
    content:
      '若感覺被尾隨或周遭環境令人不安，請立刻走進營業中的 24H 便利商店，留在櫃檯與監視器視線範圍內，向店員說明需要暫留等待親友或警方前來。',
  },
];
