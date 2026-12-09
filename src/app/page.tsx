import {
  getCurrentSekki,
  getRokuyo,
  getRokuyoColor,
  getRokuyoDescription,
  getSeasonTheme,
  toJapaneseDate,
  getDailyPurposeSuggestion,
} from "@/lib/calendar";

export default function Home() {
  const today = new Date();
  const sekki = getCurrentSekki(today);
  const rokuyo = getRokuyo(today);
  const theme = getSeasonTheme(sekki.season);
  const rokuyoColor = getRokuyoColor(rokuyo);
  const rokuyoDesc = getRokuyoDescription(rokuyo);
  const suggestion = getDailyPurposeSuggestion(rokuyo, sekki);
  const japaneseDate = toJapaneseDate(today);

  return (
    <div className={`min-h-screen bg-gradient-to-br ${theme.gradient} flex flex-col`}>
      {/* ヘッダー */}
      <header className="px-6 py-4 flex items-center justify-between">
        <div className={`text-lg font-bold tracking-widest ${theme.textColor}`}>
          参拝むすび
        </div>
        <button className={`text-sm ${theme.accentColor} border border-current rounded-full px-4 py-1`}>
          記録する
        </button>
      </header>

      {/* メインコンテンツ */}
      <main className="flex-1 flex flex-col items-center px-6 py-8 gap-6 max-w-md mx-auto w-full">

        {/* 日付カード */}
        <div className="w-full bg-white/70 backdrop-blur-sm rounded-3xl p-6 shadow-sm">
          <p className={`text-xs tracking-widest mb-1 ${theme.accentColor}`}>今日の暦</p>
          <h1 className={`text-base font-medium ${theme.textColor} mb-4`}>
            {japaneseDate}
          </h1>

          {/* 六曜 */}
          <div className="flex items-start gap-4">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-xl font-bold shadow-sm flex-shrink-0"
              style={{ backgroundColor: rokuyoColor }}
            >
              {rokuyo}
            </div>
            <div className="flex-1">
              <p className={`text-xs font-medium mb-1 ${theme.accentColor}`}>六曜</p>
              <p className={`text-sm leading-relaxed ${theme.textColor}`}>{rokuyoDesc}</p>
            </div>
          </div>
        </div>

        {/* 二十四節気カード */}
        <div className="w-full bg-white/70 backdrop-blur-sm rounded-3xl p-6 shadow-sm">
          <p className={`text-xs tracking-widest mb-3 ${theme.accentColor}`}>二十四節気</p>
          <div className="flex items-center gap-4">
            <span className="text-4xl">{sekki.emoji}</span>
            <div>
              <h2 className={`text-2xl font-bold tracking-wider ${theme.textColor}`}>
                {sekki.name}
              </h2>
              <p className={`text-sm mt-1 leading-relaxed ${theme.textColor} opacity-80`}>
                {sekki.description}
              </p>
            </div>
          </div>
        </div>

        {/* 今日の参拝提案 */}
        <div className="w-full bg-white/60 backdrop-blur-sm rounded-3xl p-6 shadow-sm border border-white/50">
          <p className={`text-xs tracking-widest mb-2 ${theme.accentColor}`}>今日の参拝提案</p>
          <p className={`text-sm leading-relaxed ${theme.textColor}`}>
            {suggestion}
          </p>
        </div>

        {/* 参拝記録ボタン */}
        <button
          className={`w-full py-4 rounded-3xl text-white font-medium tracking-widest shadow-md text-base`}
          style={{ backgroundColor: rokuyoColor }}
        >
          ＋ 参拝を記録する
        </button>

        {/* 季節インジケーター */}
        <div className="flex gap-3 justify-center">
          {(["spring", "summer", "autumn", "winter"] as const).map((s) => {
            const colors = {
              spring: "bg-pink-300",
              summer: "bg-emerald-400",
              autumn: "bg-amber-400",
              winter: "bg-indigo-300",
            };
            return (
              <div
                key={s}
                className={`w-2 h-2 rounded-full ${colors[s]} ${s === sekki.season ? "opacity-100 scale-125" : "opacity-30"} transition-all`}
              />
            );
          })}
        </div>
      </main>

      {/* ボトムナビ（将来用プレースホルダー） */}
      <nav className="bg-white/80 backdrop-blur-sm border-t border-white/50 px-6 py-3">
        <div className="flex justify-around max-w-md mx-auto">
          {[
            { icon: "🏠", label: "今日" },
            { icon: "📝", label: "記録" },
            { icon: "📅", label: "暦" },
            { icon: "📚", label: "知識" },
          ].map(({ icon, label }) => (
            <button key={label} className={`flex flex-col items-center gap-1 ${label === "今日" ? theme.accentColor : "text-gray-400"}`}>
              <span className="text-xl">{icon}</span>
              <span className="text-xs">{label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
