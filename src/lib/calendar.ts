// 六曜の計算
// 旧暦の月日の合計 % 6 で求める
// 旧暦変換は簡易実装（グレゴリオ暦からの近似）

export type Rokuyo = "大安" | "赤口" | "先勝" | "友引" | "先負" | "仏滅";
export type Sekki = {
  name: string;
  emoji: string;
  season: "spring" | "summer" | "autumn" | "winter";
  description: string;
};

// 二十四節気データ
const SEKKI_LIST: { month: number; day: number; sekki: Sekki }[] = [
  { month: 2, day: 4,  sekki: { name: "立春", emoji: "🌸", season: "spring", description: "春の始まり。梅の花が咲き始める頃" } },
  { month: 2, day: 19, sekki: { name: "雨水", emoji: "🌧", season: "spring", description: "雪が雨に変わり、氷が溶け始める頃" } },
  { month: 3, day: 6,  sekki: { name: "啓蟄", emoji: "🐛", season: "spring", description: "冬ごもりの虫が地上に出てくる頃" } },
  { month: 3, day: 21, sekki: { name: "春分", emoji: "🌼", season: "spring", description: "昼と夜の長さが等しくなる日" } },
  { month: 4, day: 5,  sekki: { name: "清明", emoji: "🌿", season: "spring", description: "万物が清らかで生き生きとする頃" } },
  { month: 4, day: 20, sekki: { name: "穀雨", emoji: "🌱", season: "spring", description: "穀物を育てる雨が降る頃" } },
  { month: 5, day: 6,  sekki: { name: "立夏", emoji: "🌿", season: "summer", description: "夏の始まり。新緑が眩しい頃" } },
  { month: 5, day: 21, sekki: { name: "小満", emoji: "☀️", season: "summer", description: "万物が成長し、満ちてくる頃" } },
  { month: 6, day: 6,  sekki: { name: "芒種", emoji: "🌾", season: "summer", description: "稲などの種をまく頃" } },
  { month: 6, day: 21, sekki: { name: "夏至", emoji: "🌞", season: "summer", description: "一年で最も昼が長い日" } },
  { month: 7, day: 7,  sekki: { name: "小暑", emoji: "🌻", season: "summer", description: "梅雨が明け、暑さが本格的になる頃" } },
  { month: 7, day: 23, sekki: { name: "大暑", emoji: "🔥", season: "summer", description: "一年で最も暑い頃" } },
  { month: 8, day: 7,  sekki: { name: "立秋", emoji: "🍂", season: "autumn", description: "秋の始まり。朝夕に涼しさを感じる頃" } },
  { month: 8, day: 23, sekki: { name: "処暑", emoji: "🌤", season: "autumn", description: "暑さが和らぎ始める頃" } },
  { month: 9, day: 8,  sekki: { name: "白露", emoji: "💧", season: "autumn", description: "草の葉に白露が宿る頃" } },
  { month: 9, day: 23, sekki: { name: "秋分", emoji: "🍁", season: "autumn", description: "昼と夜の長さが等しくなる日" } },
  { month: 10, day: 8, sekki: { name: "寒露", emoji: "🍂", season: "autumn", description: "冷たい露が草木に宿る頃" } },
  { month: 10, day: 23,sekki: { name: "霜降", emoji: "🌫", season: "autumn", description: "霜が降り始める頃" } },
  { month: 11, day: 7, sekki: { name: "立冬", emoji: "❄️", season: "winter", description: "冬の始まり。冷え込みが厳しくなる頃" } },
  { month: 11, day: 22,sekki: { name: "小雪", emoji: "🌨", season: "winter", description: "雪が降り始める頃。まだ積もるほどではない" } },
  { month: 12, day: 7, sekki: { name: "大雪", emoji: "❄️", season: "winter", description: "雪が本格的に降る頃" } },
  { month: 12, day: 22,sekki: { name: "冬至", emoji: "🌙", season: "winter", description: "一年で最も夜が長い日" } },
  { month: 1, day: 6,  sekki: { name: "小寒", emoji: "🥶", season: "winter", description: "寒さが厳しくなり始める頃" } },
  { month: 1, day: 20, sekki: { name: "大寒", emoji: "🌬", season: "winter", description: "一年で最も寒い頃" } },
];

// 今日の二十四節気を取得（その日が属する節気を返す）
export function getCurrentSekki(date: Date): Sekki {
  const month = date.getMonth() + 1;
  const day = date.getDate();

  // 今年の節気リストを月日でソート
  const sorted = [...SEKKI_LIST].sort((a, b) => {
    const aVal = a.month * 100 + a.day;
    const bVal = b.month * 100 + b.day;
    return aVal - bVal;
  });

  const current = month * 100 + day;

  // 今日以前の最後の節気を探す
  let currentSekki = sorted[sorted.length - 1].sekki; // デフォルト：大寒
  for (const item of sorted) {
    const itemVal = item.month * 100 + item.day;
    if (itemVal <= current) {
      currentSekki = item.sekki;
    }
  }
  return currentSekki;
}

// 旧暦月日の簡易計算（天保暦近似）
function toLunarMonthDay(date: Date): { month: number; day: number } {
  // 1900年1月31日 = 旧暦1900年1月1日 を基点とする簡易計算
  const base = new Date(1900, 0, 31);
  const diffMs = date.getTime() - base.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  // 1朔望月 = 29.53059日
  const LUNAR_MONTH = 29.53059;
  const totalMonths = diffDays / LUNAR_MONTH;
  const monthIndex = Math.floor(totalMonths);
  const dayInMonth = Math.floor((totalMonths - monthIndex) * LUNAR_MONTH) + 1;
  const lunarMonth = ((monthIndex % 12) + 12) % 12 + 1;

  return { month: lunarMonth, day: dayInMonth };
}

// 六曜の計算
export function getRokuyo(date: Date): Rokuyo {
  const { month, day } = toHlunarMonthDay(date);
  const ROKUYO_LIST: Rokuyo[] = ["先勝", "友引", "先負", "仏滅", "大安", "赤口"];
  const index = (month + day) % 6;
  return ROKUYO_LIST[index];
}

function toHlunarMonthDay(date: Date): { month: number; day: number } {
  return toLunarMonthDay(date);
}

// 六曜の色
export function getRokuyoColor(rokuyo: Rokuyo): string {
  const colors: Record<Rokuyo, string> = {
    大安: "#c0392b",   // 赤
    赤口: "#e74c3c",   // 朱
    先勝: "#2980b9",   // 青
    友引: "#27ae60",   // 緑
    先負: "#8e44ad",   // 紫
    仏滅: "#7f8c8d",   // グレー
  };
  return colors[rokuyo];
}

// 六曜の説明
export function getRokuyoDescription(rokuyo: Rokuyo): string {
  const descriptions: Record<Rokuyo, string> = {
    大安: "最も縁起の良い日。参拝に最適です",
    赤口: "正午のみ吉。午前・午後は凶とされます",
    先勝: "午前中が吉。早めの参拝がおすすめ",
    友引: "友を引く日。慶事に良い日とされます",
    先負: "午後が吉。ゆっくりとしたお参りを",
    仏滅: "万事凶とされる日。心静かにお参りを",
  };
  return descriptions[rokuyo];
}

// 季節テーマ
export type SeasonTheme = {
  gradient: string;
  textColor: string;
  accentColor: string;
  bgPattern: string;
  seasonLabel: string;
};

export function getSeasonTheme(season: "spring" | "summer" | "autumn" | "winter"): SeasonTheme {
  const themes: Record<string, SeasonTheme> = {
    spring: {
      gradient: "from-pink-100 via-rose-50 to-green-100",
      textColor: "text-rose-900",
      accentColor: "text-rose-600",
      bgPattern: "bg-pink-50",
      seasonLabel: "春",
    },
    summer: {
      gradient: "from-emerald-100 via-sky-50 to-blue-100",
      textColor: "text-emerald-900",
      accentColor: "text-emerald-600",
      bgPattern: "bg-sky-50",
      seasonLabel: "夏",
    },
    autumn: {
      gradient: "from-orange-100 via-amber-50 to-red-100",
      textColor: "text-amber-900",
      accentColor: "text-amber-700",
      bgPattern: "bg-orange-50",
      seasonLabel: "秋",
    },
    winter: {
      gradient: "from-slate-100 via-blue-50 to-indigo-100",
      textColor: "text-slate-900",
      accentColor: "text-indigo-600",
      bgPattern: "bg-slate-50",
      seasonLabel: "冬",
    },
  };
  return themes[season];
}

// 和暦フォーマット
export function toJapaneseDate(date: Date): string {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  const weekdays = ["日", "月", "火", "水", "木", "金", "土"];
  const weekday = weekdays[date.getDay()];

  // 令和計算（2019年5月1日〜）
  let eraName = "";
  let eraYear = 0;
  if (year >= 2019 && (year > 2019 || month >= 5)) {
    eraName = "令和";
    eraYear = year - 2018;
  } else if (year >= 1989) {
    eraName = "平成";
    eraYear = year - 1988;
  }

  return `${year}年${month}月${day}日（${weekday}）${eraName}${eraYear}年`;
}

// 願い事カテゴリの提案（六曜・節気に基づく）
export function getDailyPurposeSuggestion(rokuyo: Rokuyo, sekki: Sekki): string {
  if (rokuyo === "大安") return "今日は大安。どんな願い事も叶いやすい吉日です";
  if (rokuyo === "友引") return "友引の日は縁結びや人間関係の願いが向いています";
  if (sekki.season === "spring") return "芽吹きの季節。新しいことへの挑戦や仕事運アップに";
  if (sekki.season === "summer") return "エネルギー旺盛な夏。健康や仕事の飛躍を願うのに最適";
  if (sekki.season === "autumn") return "実りの秋。金運や学業の成就を願う参拝がおすすめ";
  if (sekki.season === "winter") return "静かな冬。家族の健康や厄除けのお参りに向いています";
  return "今日の参拝で、心を静めて願いを込めてみましょう";
}
