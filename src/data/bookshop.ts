import type { ImageMetadata } from "astro";
import akirameruYukiCover from "../assets/books/akirameru-yuki.jpg";
import bukkyoHyakuninIsshuCover from "../assets/books/bukkyo-hyakunin-isshu.jpg";
import eDeYomuKanmuryojukyoCover from "../assets/books/e-de-yomu-kanmuryojukyo.jpg";
import ehonGohanNoKokoroCover from "../assets/books/ehon-gohan-no-kokoro.jpg";
import emonogatariShoshinge2Cover from "../assets/books/emonogatari-shoshinge-2.jpg";
import emonogatariShoshingeCover from "../assets/books/emonogatari-shoshinge.jpg";
import heiwaToSensoCover from "../assets/books/heiwa-to-senso.jpg";
import jigokuToGokurakuCover from "../assets/books/jigoku-to-gokuraku.jpg";
import mangaShoshingeGeCover from "../assets/books/manga-shoshinge-ge.jpg";
import mangaShoshingeJoCover from "../assets/books/manga-shoshinge-jo.jpg";
import montoMonoshirichoGeCover from "../assets/books/monto-monoshiricho-ge.jpg";
import montoMonoshirichoJoCover from "../assets/books/monto-monoshiricho-jo.jpg";
import ojiichanNoGokurakuGokurakuCover from "../assets/books/ojiichan-no-gokuraku-gokuraku.jpg";
import shinranGaMichibikuTannishoCover from "../assets/books/shinran-ga-michibiku-tannisho.jpg";
import shinranShoninNoShogaiCover from "../assets/books/shinran-shonin-no-shogai.jpg";
import shoshinNembutsuMonogatariCover from "../assets/books/shoshin-nembutsu-monogatari.jpg";
import shirokiRengeNoHirakuTokiCover from "../assets/books/shiroki-renge-no-hiraku-toki.jpg";
import tanukiNoTenaraiCover from "../assets/books/tanuki-no-tenarai.jpg";
import umiNoShogakkoCover from "../assets/books/umi-no-shogakko.jpg";
import yankeeToJushokuCover from "../assets/books/yankee-to-jushoku.jpg";
import bukkyoShokubutsuZukanCover from "../assets/books/bukkyo-shokubutsu-zukan.jpg";
import ikimonoToBukkyoCover from "../assets/books/ikimono-to-bukkyo.jpg";
import inochiKagayaku365Cover from "../assets/books/inochi-kagayaku-365.jpg";
import jakuchoAisaretaHibiCover from "../assets/books/jakucho-aisareta-hibi.jpg";
import kokoroNoNurieCover from "../assets/books/kokoro-no-nurie.jpg";
import kokoroNoTeashiCover from "../assets/books/kokoro-no-teashi.jpg";
import okagesamaPostcardsCover from "../assets/books/okagesama-postcards.jpg";
import shinranShoninGoedenCover from "../assets/books/shinran-shonin-goeden.jpg";
import shojinGohanCover from "../assets/books/shojin-gohan.jpg";
import shoshingeMonoshirichoCover from "../assets/books/shoshinge-monoshiricho.jpg";

export interface BookshopBook {
  id: string;
  coverImage?: ImageMetadata;
  genre: string;
  title: string;
  authors: string;
  publisher: string;
  regularPriceYen: number;
  summary: string;
  productUrl?: string;
}

export interface BookshopCatalog {
  id: string;
  status: "current" | "ended";
  eventId: string;
  eventTitle: string;
  eventStartAt: string;
  eventEndAt?: string;
  eventSectionLabel: string;
  eventHeading: string;
  eventButtonLabel: string;
  updatedAt: string;
  caption: string;
  stockById: Record<string, number>;
  stockUnit?: "点";
  stockNote?: string;
  assortmentSourceId?: string;
  eventNumber?: number;
  cumulativeSoldTotal?: number;
  cumulativeSoldAsOf?: string;
  cumulativeSoldById?: Record<string, number>;
  newArrivalIds: string[];
}

export const bookshopBooks: BookshopBook[] = [
  {
    id: "shinran-shonin-no-shogai",
    coverImage: shinranShoninNoShogaiCover,
    genre: "親鸞",
    title: "親鸞聖人の生涯",
    authors: "梯 實圓 著",
    publisher: "法藏館",
    regularPriceYen: 1980,
    summary: "親鸞聖人の歩みをたどる一冊です。",
    productUrl: "https://pub.hozokan.co.jp/book/b523841.html",
  },
  {
    id: "emonogatari-shoshinge",
    coverImage: emonogatariShoshingeCover,
    genre: "正信偈",
    title: "絵ものがたり正信偈【絵本】",
    authors: "浅野 執持 文・市角 壮玄 絵",
    publisher: "法藏館",
    regularPriceYen: 1430,
    summary: "正信偈の内容を絵と物語で伝える絵本です。",
    productUrl: "https://pub.hozokan.co.jp/book/b523813.html",
  },
  {
    id: "emonogatari-shoshinge-2",
    coverImage: emonogatariShoshinge2Cover,
    genre: "正信偈",
    title: "絵ものがたり 正信偈2【絵本】",
    authors: "浅野 執持 文・釈 徹宗 解説・藤井 智子ほか 絵",
    publisher: "法藏館",
    regularPriceYen: 1430,
    summary: "正信偈を絵と物語で読むシリーズの第2巻です。",
    productUrl: "https://pub.hozokan.co.jp/book/b588846.html",
  },
  {
    id: "manga-shoshinge-jo",
    coverImage: mangaShoshingeJoCover,
    genre: "正信偈",
    title: "まんが正信偈のおはなし 上巻（漫画） 仏さまの教え",
    authors: "和田 真雄 原著・森村 たつお イラスト",
    publisher: "法藏館",
    regularPriceYen: 734,
    summary: "正信偈に説かれる仏さまの教えを漫画で紹介します。",
    productUrl: "https://pub.hozokan.co.jp/book/b523533.html",
  },
  {
    id: "manga-shoshinge-ge",
    coverImage: mangaShoshingeGeCover,
    genre: "正信偈",
    title: "まんが正信偈のおはなし 下巻（漫画） 七人の高僧の教え",
    authors: "和田 真雄 原著・森村 たつお イラスト",
    publisher: "法藏館",
    regularPriceYen: 734,
    summary: "七人の高僧の教えを漫画で紹介する下巻です。",
    productUrl: "https://pub.hozokan.co.jp/book/b523534.html",
  },
  {
    id: "shoshin-nembutsu-monogatari",
    coverImage: shoshinNembutsuMonogatariCover,
    genre: "正信偈",
    title: "正信念仏物語",
    authors: "松下 雅文 訳",
    publisher: "法藏館",
    regularPriceYen: 220,
    summary: "正信偈を物語として読み進められる小冊子です。",
    productUrl: "https://pub.hozokan.co.jp/book/b616793.html",
  },
  {
    id: "monto-monoshiricho-jo",
    coverImage: montoMonoshirichoJoCover,
    genre: "実用",
    title: "門徒もの知り帳 上",
    authors: "野々村 智剣 著",
    publisher: "法藏館",
    regularPriceYen: 935,
    summary: "門徒として知っておきたいことをまとめた上巻です。",
    productUrl: "https://pub.hozokan.co.jp/book/b523922.html",
  },
  {
    id: "monto-monoshiricho-ge",
    coverImage: montoMonoshirichoGeCover,
    genre: "実用",
    title: "門徒もの知り帳 下",
    authors: "野々村 智剣 著",
    publisher: "法藏館",
    regularPriceYen: 628,
    summary: "門徒として知っておきたいことをまとめた下巻です。",
    productUrl: "https://pub.hozokan.co.jp/book/b523923.html",
  },
  {
    id: "shinran-ga-michibiku-tannisho",
    coverImage: shinranGaMichibikuTannishoCover,
    genre: "歎異抄",
    title: "親鸞が導く 歎異抄",
    authors: "釈 徹宗 監",
    publisher: "リベラル社",
    regularPriceYen: 1210,
    summary: "親鸞聖人の教えから歎異抄を読む入門書です。",
    productUrl: "https://pub.hozokan.co.jp/book/b673621.html",
  },
  {
    id: "yankee-to-jushoku",
    coverImage: yankeeToJushokuCover,
    genre: "仏教",
    title: "ヤンキーと住職（漫画）",
    authors: "近藤丸",
    publisher: "KADOKAWA",
    regularPriceYen: 1760,
    summary: "漫画で仏教に触れられる一冊です。",
    productUrl: "https://pub.hozokan.co.jp/book/b621833.html",
  },
  {
    id: "jigoku-to-gokuraku",
    coverImage: jigokuToGokurakuCover,
    genre: "仏教",
    title: "地獄と極楽（漫画）",
    authors: "野沢 ともかつ 画・勝崎 裕彦 監",
    publisher: "大道社",
    regularPriceYen: 700,
    summary: "地獄と極楽について漫画で伝える本です。",
    productUrl: "https://pub.hozokan.co.jp/book/b590675.html",
  },
  {
    id: "tanuki-no-tenarai",
    coverImage: tanukiNoTenaraiCover,
    genre: "仏教",
    title: "たぬきの手習い（絵本）",
    authors: "こやま もえ 作画",
    publisher: "東本願寺出版",
    regularPriceYen: 1540,
    summary: "絵本を通して仏教に親しめる一冊です。",
    productUrl: "https://pub.hozokan.co.jp/book/b674378.html",
  },
  {
    id: "umi-no-shogakko",
    coverImage: umiNoShogakkoCover,
    genre: "教育",
    title: "海の小学校（絵本）",
    authors: "あまん きみこ 文・いとう えみ 絵",
    publisher: "本願寺出版社",
    regularPriceYen: 1320,
    summary: "海の小学校を描いた子ども向けの絵本です。",
    productUrl: "https://pub.hozokan.co.jp/book/b531905.html",
  },
  {
    id: "heiwa-to-senso",
    coverImage: heiwaToSensoCover,
    genre: "教育",
    title: "へいわとせんそう（絵本）",
    authors: "谷川 俊太郎 文・Noritake 絵",
    publisher: "ブロンズ新社",
    regularPriceYen: 1320,
    summary: "平和と戦争を対比しながら考える絵本です。",
    productUrl: "https://pub.hozokan.co.jp/book/b674220.html",
  },
  {
    id: "ojiichan-no-gokuraku-gokuraku",
    coverImage: ojiichanNoGokurakuGokurakuCover,
    genre: "教育",
    title: "おじいちゃんの ごくらく ごくらく（絵本）",
    authors: "西本 鶏介 作・長谷川 義史 絵",
    publisher: "すずき出版",
    regularPriceYen: 1650,
    summary: "おじいちゃんとの物語を通して、いのちを見つめる絵本です。",
    productUrl: "https://pub.hozokan.co.jp/book/b645417.html",
  },
  {
    id: "ehon-gohan-no-kokoro",
    coverImage: ehonGohanNoKokoroCover,
    genre: "仏教",
    title: "えほん ごはんのこころ",
    authors: "前田 まゆみ 文・絵",
    publisher: "春秋社",
    regularPriceYen: 2200,
    summary: "食べものや料理する人への感謝を、日々の食卓から考える絵本です。",
    productUrl: "https://pub.hozokan.co.jp/book/b677850.html",
  },
  {
    id: "e-de-yomu-kanmuryojukyo",
    coverImage: eDeYomuKanmuryojukyoCover,
    genre: "仏教",
    title: "絵で読む観無量寿経",
    authors: "稲葉 是邦 文・佐川 美代太郎 絵",
    publisher: "西山浄土宗",
    regularPriceYen: 2200,
    summary: "観無量寿経の世界を、印象的な絵と簡潔な言葉で表した一冊です。",
    productUrl: "https://pub.hozokan.co.jp/book/b542389.html",
  },
  {
    id: "akirameru-yuki",
    coverImage: akirameruYukiCover,
    genre: "道徳",
    title: "あきらめる勇気",
    authors: "松永 信也 著",
    publisher: "法藏館",
    regularPriceYen: 1540,
    summary: "視覚を失った著者が、障害の現実と日々の豊かさを綴った随筆です。",
    productUrl: "https://pub.hozokan.co.jp/book/b654710.html",
  },
  {
    id: "bukkyo-hyakunin-isshu",
    coverImage: bukkyoHyakuninIsshuCover,
    genre: "文学",
    title: "仏教百人一首 万葉の歌人から宮沢賢治まで",
    authors: "大角 修 編著",
    publisher: "法藏館",
    regularPriceYen: 1540,
    summary:
      "和歌や俳句などに表れた日本仏教の心を、万葉の歌人から宮沢賢治までたどります。",
    productUrl: "https://pub.hozokan.co.jp/book/b553877.html",
  },
  {
    id: "okaasan-okawari-arimasenka",
    genre: "法話・随筆",
    title: "お母さんお変りありませんか",
    authors: "山野 千代子 著",
    publisher: "百華苑",
    regularPriceYen: 1870,
    summary:
      "病を通して得た聞法のよろこびを、母への手紙としてつづった一冊です。",
  },
  {
    id: "shiroki-renge-no-hiraku-toki",
    coverImage: shirokiRengeNoHirakuTokiCover,
    genre: "法話・随筆",
    title: "白き蓮華のひらく刻",
    authors: "森田 真円 著",
    publisher: "本願寺出版社",
    regularPriceYen: 1320,
    summary: "大学生に向けて、仏教の教えをやさしく語る法話集です。",
    productUrl: "https://j-soken.jp/read/8945",
  },
  {
    id: "shoshinge-monoshiricho",
    coverImage: shoshingeMonoshirichoCover,
    genre: "実用",
    title: "正信偈もの知り帳",
    authors: "野々村 智剣 著・仏教文化研究会 編",
    publisher: "法藏館",
    regularPriceYen: 935,
    summary: "身近なお勤め、正信偈の疑問に答える入門書です。",
    productUrl: "https://pub.hozokan.co.jp/book/b523924.html",
  },
  {
    id: "jakucho-aisareta-hibi",
    coverImage: jakuchoAisaretaHibiCover,
    genre: "エッセイ",
    title: "寂聴 愛された日々",
    authors: "岡田 匠 著",
    publisher: "法藏館",
    regularPriceYen: 2200,
    summary: "瀬戸内寂聴とゆかりのある人たちが、その素顔を語ります。",
    productUrl: "https://pub.hozokan.co.jp/book/b680645.html",
  },
  {
    id: "ikimono-to-bukkyo",
    coverImage: ikimonoToBukkyoCover,
    genre: "エッセイ",
    title: "生きものたちと仏教のはなし",
    authors: "華園 真慶 著",
    publisher: "法藏館",
    regularPriceYen: 1430,
    summary: "獣医学を学んだ僧侶が、生きもののいのちを仏教から考えます。",
    productUrl: "https://pub.hozokan.co.jp/book/b623821.html",
  },
  {
    id: "shinran-shonin-goeden",
    coverImage: shinranShoninGoedenCover,
    genre: "親鸞",
    title: "親鸞聖人 御絵伝",
    authors: "福田 正朗 編著",
    publisher: "法藏館",
    regularPriceYen: 550,
    summary: "報恩講に掲げる御絵伝を、カラーの図版で読み解く冊子です。",
    productUrl: "https://pub.hozokan.co.jp/book/b523811.html",
  },
  {
    id: "okagesama-postcards",
    coverImage: okagesamaPostcardsCover,
    genre: "絵はがき",
    title: "おかげさま",
    authors: "吉田 ゆずる 絵・ことば",
    publisher: "法藏館",
    regularPriceYen: 385,
    summary: "やさしい絵と言葉を添えた、12枚入りの絵はがきセットです。",
    productUrl: "https://pub.hozokan.co.jp/book/b524056.html",
  },
  {
    id: "kokoro-no-nurie",
    coverImage: kokoroNoNurieCover,
    genre: "塗り絵",
    title: "京の宮絵師 安川如風の描く こころのぬりえ",
    authors: "安川 如風 著",
    publisher: "法藏館",
    regularPriceYen: 1430,
    summary: "天人や花鳥を描いた、切り離して楽しめる塗り絵です。",
    productUrl: "https://pub.hozokan.co.jp/book/b586984.html",
  },
  {
    id: "shojin-gohan",
    coverImage: shojinGohanCover,
    genre: "実用",
    title: "精進ごはん おうちでできるレシピ108",
    authors: "森 かおる 著",
    publisher: "東本願寺出版",
    regularPriceYen: 1430,
    summary: "野菜や豆腐、乾物を使った家庭向けの精進料理108品を紹介します。",
    productUrl: "https://pub.hozokan.co.jp/book/b605221.html",
  },
  {
    id: "bukkyo-shokubutsu-zukan",
    coverImage: bukkyoShokubutsuZukanCover,
    genre: "図鑑",
    title: "仏教ゆかりの植物図鑑",
    authors: "松下 俊英 文・大島 加奈子 絵",
    publisher: "東本願寺出版",
    regularPriceYen: 1210,
    summary: "仏典に登場する植物を、釈尊の生涯と色彩豊かな絵でたどります。",
    productUrl: "https://pub.hozokan.co.jp/book/b623840.html",
  },
  {
    id: "inochi-kagayaku-365",
    coverImage: inochiKagayaku365Cover,
    genre: "エッセイ",
    title: "いのち輝く365日",
    authors: "川村 妙慶 著",
    publisher: "国書刊行会",
    regularPriceYen: 1540,
    summary: "季節を感じながら一日一つ、暮らしのヒントになる言葉を読めます。",
    productUrl: "https://pub.hozokan.co.jp/book/b532007.html",
  },
  {
    id: "kokoro-no-teashi",
    coverImage: kokoroNoTeashiCover,
    genre: "エッセイ",
    title: "中村久子自伝 こころの手足 普及版",
    authors: "中村 久子 著",
    publisher: "春秋社",
    regularPriceYen: 1430,
    summary: "幼くして手足を失った著者が、自らの歩みをつづった自伝です。",
    productUrl: "https://pub.hozokan.co.jp/book/b588932.html",
  },
];

export const bookshopCatalogs: BookshopCatalog[] = [
  {
    id: "2027-goshoki-houonkou",
    status: "current",
    eventId: "2027-01-15-goshoki-houonkou",
    eventTitle: "御正忌報恩講",
    eventStartAt: "2027-01-15T00:00:00+09:00",
    eventEndAt: "2027-01-16T23:59:00+09:00",
    eventSectionLabel: "次回のお寺本や",
    eventHeading: "御正忌報恩講で開きます",
    eventButtonLabel: "御正忌報恩講の予定を見る",
    updatedAt: "2026-12-10",
    caption: "2027年1月の御正忌報恩講で販売予定の本と絵はがき",
    stockUnit: "点",
    stockNote: "御正忌報恩講に合わせ、新しい品揃えでご用意します。",
    stockById: {
      "monto-monoshiricho-jo": 2,
      "monto-monoshiricho-ge": 2,
      "shoshinge-monoshiricho": 2,
      "manga-shoshinge-jo": 2,
      "manga-shoshinge-ge": 2,
      "jakucho-aisareta-hibi": 2,
      "ikimono-to-bukkyo": 2,
      "shinran-shonin-goeden": 2,
      "okagesama-postcards": 2,
      "kokoro-no-nurie": 2,
      "shojin-gohan": 2,
      "bukkyo-shokubutsu-zukan": 2,
      "inochi-kagayaku-365": 2,
      "jigoku-to-gokuraku": 2,
      "kokoro-no-teashi": 2,
    },
    newArrivalIds: [],
  },
  {
    id: "2026-buppu-houonkou",
    status: "ended",
    eventId: "2026-11-27-saizu-buppu-houonkou",
    eventTitle: "西津仏婦報恩講",
    eventStartAt: "2026-11-28T13:30:00+09:00",
    eventSectionLabel: "これまでのお寺本や",
    eventHeading: "西津仏婦報恩講で開きました",
    eventButtonLabel: "西津仏婦報恩講の記録を見る",
    updatedAt: "2026-11-17",
    caption: "2026年11月28日の西津仏婦報恩講で販売予定の本",
    assortmentSourceId: "2026-autumn-houza",
    // 利用者確認: 売れた分を補充し、前回と同じ品揃え・冊数にする予定。
    stockNote: "前回の秋法座と同じ品揃え・冊数に補充してご用意する予定です。",
    stockById: {
      "shinran-shonin-no-shogai": 1,
      "emonogatari-shoshinge": 2,
      "emonogatari-shoshinge-2": 2,
      "manga-shoshinge-jo": 2,
      "manga-shoshinge-ge": 2,
      "shoshin-nembutsu-monogatari": 2,
      "monto-monoshiricho-jo": 2,
      "monto-monoshiricho-ge": 2,
      "shinran-ga-michibiku-tannisho": 1,
      "yankee-to-jushoku": 2,
      "jigoku-to-gokuraku": 2,
      "tanuki-no-tenarai": 2,
      "umi-no-shogakko": 1,
      "heiwa-to-senso": 1,
      "ojiichan-no-gokuraku-gokuraku": 2,
      "ehon-gohan-no-kokoro": 2,
      "e-de-yomu-kanmuryojukyo": 2,
      "akirameru-yuki": 1,
      "bukkyo-hyakunin-isshu": 2,
      "okaasan-okawari-arimasenka": 2,
      "shiroki-renge-no-hiraku-toki": 2,
    },
    eventNumber: 5,
    cumulativeSoldTotal: 29,
    cumulativeSoldAsOf: "2026-08-08",
    cumulativeSoldById: {
      "shinran-shonin-no-shogai": 3,
      "emonogatari-shoshinge": 3,
      "emonogatari-shoshinge-2": 2,
      "manga-shoshinge-jo": 3,
      "manga-shoshinge-ge": 1,
      "shoshin-nembutsu-monogatari": 2,
      "monto-monoshiricho-jo": 2,
      "monto-monoshiricho-ge": 1,
      "shinran-ga-michibiku-tannisho": 2,
      "yankee-to-jushoku": 1,
      "jigoku-to-gokuraku": 3,
      "umi-no-shogakko": 1,
      "heiwa-to-senso": 1,
      "ojiichan-no-gokuraku-gokuraku": 2,
      "akirameru-yuki": 1,
    },
    newArrivalIds: [],
  },
  {
    id: "2026-autumn-houza",
    status: "ended",
    eventId: "2026-10-17-autumn-houza",
    eventTitle: "秋法座",
    eventStartAt: "2026-10-17T13:30:00+09:00",
    eventSectionLabel: "次回のお寺本や",
    eventHeading: "秋法座で開きます",
    eventButtonLabel: "秋法座の予定を見る",
    updatedAt: "2026-08-28",
    caption: "2026年10月17日の秋法座で販売予定の本",
    stockById: {
      "shinran-shonin-no-shogai": 1,
      "emonogatari-shoshinge": 2,
      "emonogatari-shoshinge-2": 2,
      "manga-shoshinge-jo": 2,
      "manga-shoshinge-ge": 2,
      "shoshin-nembutsu-monogatari": 2,
      "monto-monoshiricho-jo": 2,
      "monto-monoshiricho-ge": 2,
      "shinran-ga-michibiku-tannisho": 1,
      "yankee-to-jushoku": 2,
      "jigoku-to-gokuraku": 2,
      "tanuki-no-tenarai": 2,
      "umi-no-shogakko": 1,
      "heiwa-to-senso": 1,
      "ojiichan-no-gokuraku-gokuraku": 2,
      "ehon-gohan-no-kokoro": 2,
      "e-de-yomu-kanmuryojukyo": 2,
      "akirameru-yuki": 1,
      "bukkyo-hyakunin-isshu": 2,
      "okaasan-okawari-arimasenka": 2,
      "shiroki-renge-no-hiraku-toki": 2,
    },
    eventNumber: 4,
    cumulativeSoldTotal: 29,
    // 2026年3月の永代経、5月の降誕会、8月の盆法座の販売記録累計。
    cumulativeSoldById: {
      "shinran-shonin-no-shogai": 3,
      "emonogatari-shoshinge": 3,
      "emonogatari-shoshinge-2": 2,
      "manga-shoshinge-jo": 3,
      "manga-shoshinge-ge": 1,
      "shoshin-nembutsu-monogatari": 2,
      "monto-monoshiricho-jo": 2,
      "monto-monoshiricho-ge": 1,
      "shinran-ga-michibiku-tannisho": 2,
      "yankee-to-jushoku": 1,
      "jigoku-to-gokuraku": 3,
      "umi-no-shogakko": 1,
      "heiwa-to-senso": 1,
      "ojiichan-no-gokuraku-gokuraku": 2,
      "akirameru-yuki": 1,
    },
    newArrivalIds: [
      "bukkyo-hyakunin-isshu",
      "okaasan-okawari-arimasenka",
      "shiroki-renge-no-hiraku-toki",
    ],
  },
  {
    id: "2026-bon-houza",
    status: "ended",
    eventId: "2026-08-08-bon-houza",
    eventTitle: "盆法座",
    eventStartAt: "2026-08-08T10:00:00+09:00",
    eventSectionLabel: "これまでのお寺本や",
    eventHeading: "盆法座で開きました",
    eventButtonLabel: "盆法座の記録を見る",
    updatedAt: "2026-07-17",
    caption: "2026年8月8日の盆法座で販売した本",
    stockById: {
      "shinran-shonin-no-shogai": 1,
      "emonogatari-shoshinge": 2,
      "emonogatari-shoshinge-2": 2,
      "manga-shoshinge-jo": 2,
      "manga-shoshinge-ge": 2,
      "shoshin-nembutsu-monogatari": 2,
      "monto-monoshiricho-jo": 2,
      "monto-monoshiricho-ge": 2,
      "shinran-ga-michibiku-tannisho": 1,
      "yankee-to-jushoku": 2,
      "jigoku-to-gokuraku": 2,
      "tanuki-no-tenarai": 2,
      "umi-no-shogakko": 1,
      "heiwa-to-senso": 1,
      "ojiichan-no-gokuraku-gokuraku": 1,
      "ehon-gohan-no-kokoro": 2,
      "e-de-yomu-kanmuryojukyo": 2,
      "akirameru-yuki": 2,
    },
    newArrivalIds: [
      "ehon-gohan-no-kokoro",
      "e-de-yomu-kanmuryojukyo",
      "akirameru-yuki",
    ],
  },
];

export const currentBookshopCatalog = bookshopCatalogs[0];

const booksById = new Map(bookshopBooks.map((book) => [book.id, book]));

export function getBookshopCatalogBooks(catalog: BookshopCatalog) {
  const newArrivalIds = new Set(catalog.newArrivalIds);
  return Object.entries(catalog.stockById).flatMap(([id, stock]) => {
    const book = booksById.get(id);
    if (!book || stock <= 0) return [];
    return [
      {
        ...book,
        newArrival: newArrivalIds.has(book.id),
        stock,
        cumulativeSold: catalog.cumulativeSoldById?.[book.id] ?? 0,
      },
    ];
  });
}

export function getBookshopStockTotal(catalog: BookshopCatalog): number {
  return Object.values(catalog.stockById).reduce(
    (total, quantity) => total + quantity,
    0,
  );
}

export function specialSalePriceYen(regularPriceYen: number): number {
  return Math.floor(regularPriceYen / 100) * 100;
}
