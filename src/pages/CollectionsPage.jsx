import { Link } from "react-router-dom";
import { ImageGrid } from "../components/ImageGrid.jsx";

export function CollectionsPage({ savedImages, onSave, savedIds }) {
  return (
    <section>
      <h2>Saved Collection ({savedImages.length})</h2>
      {savedImages.length === 0 ? (
        <p>
          No saved images yet. <Link to="/">Explore Wikimedia Commons</Link> to save some!
        </p>
      ) : (
        <ImageGrid images={savedImages} onSave={onSave} savedIds={savedIds} />
      )}
    </section>
  );
}
