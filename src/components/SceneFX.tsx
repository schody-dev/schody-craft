/** Warstwy głębi sceny (epic-design): depth-1 glow atmosfery +
 *  depth-2 ghost-typografia dryfująca z paralaksą scrolla.
 *  Czysta dekoracja: aria-hidden, bez JS, reduced-motion wyłącza ruch. */
export default function SceneFX({ word, tone = "blue" }: { word: string; tone?: "blue" | "coral" }) {
  return (
    <>
      <div className={`fx-glow fx-glow--${tone}`} data-depth="1" aria-hidden />
      <div className="fx-ghost" data-depth="2" aria-hidden>{word}</div>
    </>
  );
}
