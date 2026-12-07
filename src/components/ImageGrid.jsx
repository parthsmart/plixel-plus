import { Link } from "react-router-dom";

export function ImageGrid({ images, onSave, savedIds }) {
  return (
    <div className="results-grid">
      {images.map((img) => {
        const isSaved = savedIds.has(img.id);
        return (
          <article key={img.id} className="image-card">
            <Link to={`/image/${encodeURIComponent(img.id)}`} state={{ image: img }}>
              <img src={img.thumbUrl} alt={img.title} loading="lazy" />
              <span className="image-title">{img.title}</span>
            </Link>
            <button
              type="button"
              className="save-btn"
              onClick={() => onSave(img)}
              aria-pressed={isSaved}
            >
              {isSaved ? "Saved" : "Save"}
            </button>
          </article>
        );
      })}
    </div>
  );
}
