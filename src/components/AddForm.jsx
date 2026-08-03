import { useRef, useState } from "react";
import { resizePhoto } from "../utils";

export default function AddForm({ open, onSave, showCategory, categories, namePlaceholder }) {
  const [emoji, setEmoji] = useState("");
  const [name, setName] = useState("");
  const [category, setCategory] = useState(categories?.[0]?.value ?? "");
  const [preview, setPreview] = useState("");
  const [photoDataUrl, setPhotoDataUrl] = useState("");
  const fileRef = useRef(null);

  if (!open) return null;

  async function handleFile(e) {
    const file = e.target.files[0];
    if (!file) {
      setPreview("");
      setPhotoDataUrl("");
      return;
    }
    const dataUrl = await resizePhoto(file);
    setPreview(dataUrl);
    setPhotoDataUrl(dataUrl);
  }

  function handleSave() {
    const trimmed = name.trim();
    if (!trimmed) return;
    onSave({ emoji: emoji.trim(), word: trimmed, photo: photoDataUrl, category });
    setEmoji("");
    setName("");
    setPreview("");
    setPhotoDataUrl("");
    if (fileRef.current) fileRef.current.value = "";
  }

  return (
    <div className="add-form open">
      <input
        type="text"
        placeholder="🙂"
        maxLength={4}
        aria-label="Icon (optional emoji)"
        value={emoji}
        onChange={(e) => setEmoji(e.target.value)}
      />
      <input
        type="text"
        placeholder={namePlaceholder}
        aria-label={namePlaceholder}
        maxLength={40}
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      {showCategory && (
        <select aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
      )}
      <label className="photo-field">
        📷 Photo (optional)
        <input type="file" accept="image/*" ref={fileRef} onChange={handleFile} />
        {preview && <img className="preview show" src={preview} alt="" />}
      </label>
      <button type="button" className="save" onClick={handleSave}>
        Add
      </button>
    </div>
  );
}
