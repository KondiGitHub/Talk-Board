import Tile from "./Tile";

export default function CategorySection({ className, title, items, subGroups, onSelect, photoOverrides, onSetPhoto }) {
  return (
    <section className={`category ${className}`}>
      <div className="cat-label">{title}</div>
      {items && items.length > 0 && (
        <div className="tile-grid">
          {items.map((item) => (
            <Tile
              key={item.word}
              emoji={item.emoji}
              word={item.word}
              photo={photoOverrides[item.word]}
              onSelect={onSelect}
              onSetPhoto={(dataUrl) => onSetPhoto(item.word, dataUrl)}
            />
          ))}
        </div>
      )}
      {subGroups &&
        subGroups.map((group) => (
          <div key={group.label}>
            <div className="cat-label sub">{group.label}</div>
            <div className="tile-grid">
              {group.items.map((item) => (
                <Tile
                  key={item.word}
                  emoji={item.emoji}
                  word={item.word}
                  photo={photoOverrides[item.word]}
                  onSelect={onSelect}
                  onSetPhoto={(dataUrl) => onSetPhoto(item.word, dataUrl)}
                />
              ))}
            </div>
          </div>
        ))}
    </section>
  );
}
