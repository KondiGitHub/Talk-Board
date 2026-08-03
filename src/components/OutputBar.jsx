export default function OutputBar({ sentence, onSay, onUndo, onClear }) {
  const isEmpty = sentence.length === 0;
  return (
    <div className="output">
      <div className={`word${isEmpty ? " placeholder" : ""}`} aria-live="polite">
        {isEmpty ? "Tap words below to build what he wants to say" : sentence.join(" ")}
      </div>
      <div className="output-actions">
        <button type="button" className="say-btn" aria-label="Say the sentence out loud" onClick={onSay}>
          🔊 Say it
        </button>
        <button type="button" className="icon-btn" aria-label="Remove last word" title="Undo last word" onClick={onUndo}>
          ⌫
        </button>
        <button type="button" className="icon-btn" aria-label="Clear" title="Clear" onClick={onClear}>
          ✕
        </button>
      </div>
    </div>
  );
}
