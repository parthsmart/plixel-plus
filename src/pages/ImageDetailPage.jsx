import { Link, useLocation, useParams } from "react-router-dom";

export function ImageDetailPage() {
  const { id } = useParams();
  const location = useLocation();
  const image = location.state?.image;

  if (!image) {
    return (
      <section className="detail-view">
        <p>Image #{decodeURIComponent(id || "")} details are only available from search results.</p>
        <Link to="/">Back to search</Link>
      </section>
    );
  }

  return (
    <section className="detail-view">
      <Link to="/">← Back to search</Link>
      <h2>{image.title}</h2>
      <img src={image.fullUrl} alt={image.title} className="detail-image" />
      <p>
        <a href={image.sourceUrl} target="_blank" rel="noopener noreferrer">
          View original on Wikimedia Commons ↗
        </a>
      </p>
    </section>
  );
}
