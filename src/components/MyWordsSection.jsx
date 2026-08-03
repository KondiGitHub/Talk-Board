import { useState } from "react";
import Tile from "./Tile";
import AddForm from "./AddForm";

export default function MyWordsSection({ words, onSelect, onAdd, onDelete }) {
  const [open, setOpen] = useState(false);

  return (
    <section className="category mine">
      <div className="cat-label">My Words</div>
      <div className="tile-grid">
        {words.map((item, idx) => (
          <Tile
            key={idx}
            emoji={item.emoji || "💬"}
            word={item.word}
            photo={item.photo}
            onSelect={onSelect}
            onDelete={() => onDelete(idx)}
          />
        ))}
        <button type="button" className="tile add-tile" onClick={() => setOpen((o) => !o)}>
          <span className="badge">+</span>
          <span className="label">Add word</span>
        </button>
      </div>
      <AddForm
        open={open}
        namePlaceholder="Add a word or short phrase"
        onSave={(item) => {
          onAdd(item);
          setOpen(false);
        }}
      />
    </section>
  );
}
