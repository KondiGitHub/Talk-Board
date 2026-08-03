import { useRef } from "react";
import { resizePhoto } from "../utils";

export default function Tile({ emoji, word, photo, onSelect, onDelete, onSetPhoto }) {
  const fileRef = useRef(null);

  async function handlePhotoChange(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    const dataUrl = await resizePhoto(file);
    onSetPhoto(dataUrl);
  }

  return (
    <div className="tile-wrap">
      <button type="button" className="tile" onClick={() => onSelect(word)}>
        <span className="badge">{photo ? <img src={photo} alt="" /> : emoji}</span>
        <span className="label">{word}</span>
      </button>
      {onDelete && (
        <button
          type="button"
          className="del-btn"
          aria-label={`Remove ${word}`}
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
        >
          ✕
        </button>
      )}
      {onSetPhoto && (
        <>
          <button
            type="button"
            className="tile-photo-btn"
            aria-label={`Add or change photo for ${word}`}
            onClick={(e) => {
              e.stopPropagation();
              fileRef.current?.click();
            }}
          >
            📷
          </button>
          <input
            type="file"
            accept="image/*"
            ref={fileRef}
            style={{ display: "none" }}
            onChange={handlePhotoChange}
          />
        </>
      )}
    </div>
  );
}
