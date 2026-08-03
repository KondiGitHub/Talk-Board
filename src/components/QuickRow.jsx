const ITEMS = [
  { cls: "yes", emoji: "✅", label: "Yes", word: "Yes" },
  { cls: "no", emoji: "❌", label: "No", word: "No" },
  { cls: "neutral", emoji: "➕", label: "More", word: "I want more" },
  { cls: "neutral", emoji: "✋", label: "Stop", word: "Stop, please" },
];

export default function QuickRow({ onQuickSay }) {
  return (
    <div className="quick-row">
      {ITEMS.map((it) => (
        <button key={it.word} type="button" className={`pill ${it.cls}`} onClick={() => onQuickSay(it.word)}>
          {it.emoji} {it.label}
        </button>
      ))}
    </div>
  );
}
