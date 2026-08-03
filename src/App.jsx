import { useState } from "react";
import {
  STARTERS,
  NEEDS,
  FEELINGS,
  BODY,
  ENTERTAINMENT_MAIN,
  HINDI_SINGERS,
  TELUGU_SINGERS,
  PLACES_MAIN,
  USA_PLACES,
  INDIA_PLACES,
  PEOPLE_SEED,
  PEOPLE_CATS,
  PEOPLE_LABELS,
} from "./data";
import { speak } from "./utils";
import { useLocalStorageState } from "./hooks/useLocalStorageState";
import OutputBar from "./components/OutputBar";
import QuickRow from "./components/QuickRow";
import CategorySection from "./components/CategorySection";
import PeopleSection from "./components/PeopleSection";
import MyWordsSection from "./components/MyWordsSection";

export default function App() {
  const [sentence, setSentence] = useState([]);
  const [rate, setRate] = useState(0.95);
  const [customWords, setCustomWords] = useLocalStorageState("talkboard_custom_words", []);
  const [customPeople, setCustomPeople] = useLocalStorageState("talkboard_custom_people", {});
  const [photoOverrides, setPhotoOverrides] = useLocalStorageState("talkboard_photo_overrides", {});

  function appendWord(word) {
    setSentence((s) => [...s, word]);
    speak(word, rate);
  }

  function quickSay(word) {
    setSentence([word]);
    speak(word, rate);
  }

  function sayIt() {
    if (sentence.length === 0) return;
    speak(sentence.join(" "), rate);
  }

  function undoWord() {
    setSentence((s) => s.slice(0, -1));
  }

  function clearAll() {
    setSentence([]);
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }

  function setWordPhoto(word, dataUrl) {
    setPhotoOverrides((prev) => ({ ...prev, [word]: dataUrl }));
  }

  function addCustomWord(item) {
    setCustomWords((prev) => [...prev, item]);
  }

  function deleteCustomWord(idx) {
    setCustomWords((prev) => prev.filter((_, i) => i !== idx));
  }

  function addPerson(item) {
    const { category, ...rest } = item;
    setCustomPeople((prev) => ({
      ...prev,
      [category]: [...(prev[category] || []), rest],
    }));
  }

  function deletePerson(category, idx) {
    setCustomPeople((prev) => ({
      ...prev,
      [category]: prev[category].filter((_, i) => i !== idx),
    }));
  }

  return (
    <div className="board">
      <p className="sr-only">
        A communication board that speaks a word or phrase aloud and displays it in large text when a tile is
        tapped, for someone recovering speech after brain surgery.
      </p>

      <div className="top">
        <div>
          <h1>Talk Board</h1>
          <p>Tap words to build what he wants to say, then press Say it.</p>
        </div>
        <div className="rate-toggle" role="group" aria-label="Speech speed">
          <button type="button" aria-pressed={rate === 0.95} onClick={() => setRate(0.95)}>
            Normal
          </button>
          <button type="button" aria-pressed={rate === 0.65} onClick={() => setRate(0.65)}>
            Slow
          </button>
        </div>
      </div>

      <OutputBar sentence={sentence} onSay={sayIt} onUndo={undoWord} onClear={clearAll} />
      <QuickRow onQuickSay={quickSay} />

      <CategorySection
        className="starters"
        title="Ask & Say"
        items={STARTERS}
        onSelect={appendWord}
        photoOverrides={photoOverrides}
        onSetPhoto={setWordPhoto}
      />
      <CategorySection
        className="needs"
        title="Needs"
        items={NEEDS}
        onSelect={appendWord}
        photoOverrides={photoOverrides}
        onSetPhoto={setWordPhoto}
      />
      <CategorySection
        className="feelings"
        title="Feelings"
        items={FEELINGS}
        onSelect={appendWord}
        photoOverrides={photoOverrides}
        onSetPhoto={setWordPhoto}
      />
      <CategorySection
        className="body"
        title="Where it hurts"
        items={BODY}
        onSelect={appendWord}
        photoOverrides={photoOverrides}
        onSetPhoto={setWordPhoto}
      />

      <PeopleSection
        seed={PEOPLE_SEED}
        cats={PEOPLE_CATS}
        labels={PEOPLE_LABELS}
        custom={customPeople}
        onSelect={appendWord}
        onAdd={addPerson}
        onDelete={deletePerson}
      />

      <CategorySection
        className="places"
        title="Places"
        items={PLACES_MAIN}
        subGroups={[
          { label: "USA", items: USA_PLACES },
          { label: "India", items: INDIA_PLACES },
        ]}
        onSelect={appendWord}
        photoOverrides={photoOverrides}
        onSetPhoto={setWordPhoto}
      />

      <CategorySection
        className="entertainment"
        title="Entertainment"
        items={ENTERTAINMENT_MAIN}
        subGroups={[
          { label: "Hindi Singers", items: HINDI_SINGERS },
          { label: "Telugu Singers", items: TELUGU_SINGERS },
        ]}
        onSelect={appendWord}
        photoOverrides={photoOverrides}
        onSetPhoto={setWordPhoto}
      />

      <MyWordsSection words={customWords} onSelect={appendWord} onAdd={addCustomWord} onDelete={deleteCustomWord} />
    </div>
  );
}
