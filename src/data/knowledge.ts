export const craftSteps = [
  { n: '01', name: '備竹', text: '把竹子（多用麻竹）剖成細竹條或竹篾，是所有造型的基礎材料。' },
  { n: '02', name: '紮骨架', text: '依造型用紙條或棉布條綁紮竹篾，搭出立體的骨架。' },
  { n: '03', name: '糊底紙', text: '報紙、粗紙或棉紙塗上漿糊，貼在骨架上，乾後成為「初胚」。「糊」是整體技術中最重要的一環。' },
  { n: '04', name: '貼、繪、剪、摺、雕、塑', text: '在初胚上加工細節，成為「細胚」：貼上花紋、剪出紋飾、捏塑五官、描繪色彩。' },
  { n: '05', name: '整修與裝飾', text: '最後修整、裝飾，做出一件擬真的立體作品。' },
];

export const nineSkills = ['剖', '紮', '剪', '糊', '摺', '黏', '繪', '塑', '銃'];

export const paperKinds = [
  { name: '功德紙', text: '用於喪事，送給往生者的禮品，例如靈厝。' },
  { name: '醮紙', text: '用於醮典法會，作為護壇神尊、元帥神等的替身。' },
  { name: '普度紙', text: '用於普度，例如大士爺、普度山與各式亭院。' },
  { name: '紙路', text: '用於歲時習俗，如仙佛、動物、山、厝與器用等。' },
  { name: '小事紙', text: '用於祭解除煞，如亭、關、城、橋等。' },
];

export type Work = {
  title: string;
  tag: string;
  text: string;
  color: string;
  /** 有官方影片的作品：以影片縮圖呈現，點擊可原地播放 */
  video?: { id: string; label: string; channel: string };
  /** 沒有影片的作品：改用自繪示意圖 */
  art?: 'bat';
  /** 「你也來試試」：對應下方教學作品的 id */
  tryProject: { id: string; text: string };
};

export const works: Work[] = [
  {
    title: '《房間》',
    tag: '偶動畫・空間裝置',
    text: '「紙人展」系列中的三頻道定格偶動畫空間裝置，源自他對家中紙紮與成長記憶的凝視。',
    color: 'bg-mustard',
    video: { id: 'RTlEkmqmpA4', label: '《紙人展－房間》作品片段', channel: '張徐展 ZHANG XU zhan' },
    tryProject: { id: 'house', text: '做一間自己的紙糊小屋，把「家」的記憶糊進去。' },
  },
  {
    title: '《自卑的蝙蝠》',
    tag: '偶動畫',
    text: '家中訂單減少，閒置吊掛的紙紮品看起來像倒掛的蝙蝠，成為這部作品的靈感。',
    color: 'bg-pink',
    art: 'bat',
    tryProject: { id: 'mouse', text: '用同樣的鋁線骨架＋報紙做法，把翅膀彎好、倒掛起來，就是一隻小蝙蝠。' },
  },
  {
    title: '《Si So Mi》',
    tag: '偶動畫',
    text: '靈感來自市場裡一隻被壓扁的老鼠。他想像牠不知自己怎麼離開世界，於是為牠編了一支送葬舞。偶以鋁線骨架、舊報紙與漿糊製成。',
    color: 'bg-jade text-white',
    video: { id: 'lba7PJpJ6HI', label: '2018 台北電影節入選動畫片', channel: '台北電影節 Taipei Film Festival' },
    tryProject: { id: 'mouse', text: '照著他的做法，用鋁線、舊報紙和漿糊做一隻會跳舞的小老鼠。' },
  },
  {
    title: '《熱帶複眼》',
    tag: '單頻道錄像動畫・2020–2022',
    text: '受臺灣藝陣扮裝啟發，改編東南亞民間故事「鼠鹿過河」。獲第 59 屆金馬獎最佳動畫短片。',
    color: 'bg-vermilion text-white',
    video: { id: 'rbWkZ38a5OI', label: '《熱帶複眼》預告片', channel: '張徐展 ZHANG XU zhan' },
    tryProject: { id: 'mask', text: '學藝陣的動物扮裝，用氣球和報紙糊一顆誇張可愛的動物頭。' },
  },
];

export const timeline = [
  { year: '1988', text: '生於臺灣，成長於新北市新莊的「新興糊紙店」，家族糊紙技藝傳到他已是第四代。' },
  { year: '求學', text: '從小幫家裡做糊紙，後來因為喜歡動畫而走上創作路，就讀國立臺北藝術大學新媒體藝術研究所。' },
  { year: '2012', text: '家中糊紙店面臨關門危機，促使他重新看待糊紙在成長經驗中的意義，並開始製作偶動畫。' },
  { year: '2016', text: '新興糊紙店受邀至法國巴黎設計師週（D’Days）展出，糊紙工藝受到國內外關注。' },
  { year: '2019', text: '新興糊紙店受邀至巴黎凱布朗利博物館「極樂天堂」特展（6 月）；他與姊姊張宛瑩、插畫家詹昱筑以「新興糊紙文化」之名，持續舉辦手作工作坊、推廣糊紙工藝。' },
  { year: '2021', text: '成為台灣首位獲得德意志銀行「年度藝術家」的藝術家。' },
  { year: '2022', text: '臺北市立美術館舉辦個展「複眼叢林」；《熱帶複眼》獲第 59 屆金馬獎最佳動畫短片。' },
  { year: '2023', text: '獲第 12 屆總統文化獎青年創意獎。' },
  { year: '2024', text: '獲未來世代藝術獎特別獎。' },
  { year: '2028', text: '獲選代表臺灣參加第 62 屆威尼斯國際美術雙年展台灣館（預計 2028 年 4 月舉行）。' },
];

export const sources = [
  { label: 'VERSE｜打破「紙紮」禁忌迷思，張徐展接下「糊紙世家」傳承', href: 'https://www.verse.com.tw/article/zhang-xu-zhan' },
  { label: '國家文化記憶庫｜糊紙', href: 'https://tcmb.culture.tw/zh-tw/detail?indexCode=BOCH_CountryCulture_42&id=20220825000001' },
  { label: '國家文化記憶庫｜「糊紙」的製作過程', href: 'https://tcmb.culture.tw/zh-tw/detail?indexCode=Culture_Place&id=225764' },
  { label: '中央社｜專訪新興糊紙文化張宛瑩、張徐展、詹昱筑', href: 'https://www.cna.com.tw/culture/article/20190811w004' },
  { label: '國立傳統藝術中心｜紙紮化為創作的骨——專訪藝術家張徐展', href: 'https://magazine.ncfta.gov.tw/news_content2.aspx?n=1936&sms=11548&s=82439' },
  { label: '非池中藝術網｜張徐展', href: 'https://artemperor.tw/knowledge/3005' },
  { label: 'ShoppingDesign｜2028 威尼斯雙年展台灣館藝術家揭曉', href: 'https://www.shoppingdesign.com.tw/post/view/14046' },
  { label: '內政部宗教知識+｜紙糊紥作（神像、紙厝、紙船等）', href: 'https://religion.moi.gov.tw/Knowledge/Content?ci=2&cid=119' },
];
