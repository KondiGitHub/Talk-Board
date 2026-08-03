import { useState } from "react";
import Tile from "./Tile";
import AddForm from "./AddForm";

export default function PeopleSection({ seed, cats, labels, custom, onSelect, onAdd, onDelete }) {
  const [open, setOpen] = useState(false);
  const categories = cats.map((c) => ({ value: c, label: labels[c] }));

  return (
    <section className="category people">
      <div className="cat-label">People</div>
      {cats.map((cat) => (
        <div key={cat}>
          <div className="cat-label sub">{labels[cat]}</div>
          <div className="tile-grid">
            {(seed[cat] || []).map((item) => (
              <Tile key={item.word} emoji={item.emoji} word={item.word} onSelect={onSelect} />
            ))}
            {(custom[cat] || []).map((item, idx) => (
              <Tile
                key={`custom-${idx}`}
                emoji={item.emoji || "🙂"}
                word={item.word}
                photo={item.photo}
                onSelect={onSelect}
                onDelete={() => onDelete(cat, idx)}
              />
            ))}
          </div>
        </div>
      ))}
      <div className="tile-grid">
        <button type="button" className="tile add-tile" onClick={() => setOpen((o) => !o)}>
          <span className="badge">+</span>
          <span className="label">Add person</span>
        </button>
      </div>
      <AddForm
        open={open}
        showCategory
        categories={categories}
        namePlaceholder="Name"
        onSave={(item) => {
          onAdd(item);
          setOpen(false);
        }}
      />
    </section>
  );
}
