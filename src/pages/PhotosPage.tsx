import { Link } from "react-router-dom";

interface PhotoItem {
  id: number;
  title: string;
  imageUrl: string;
}

interface PhotosPageProps {
  photos: PhotoItem[];
}

export function PhotosPage({ photos }: PhotosPageProps) {
  return (
    <section className="page-card">
      <h1 className="page-title">Фотографії міста</h1>
      <div className="cards-grid">
        {photos.map((photo) => (
          <div key={photo.id} className="item-card">
            <img src={photo.imageUrl} alt={photo.title} />
            <div className="item-card-body">
              <h3>{photo.title}</h3>
            </div>
          </div>
        ))}
      </div>
      <Link to="/" className="back-btn">
        ← На головну
      </Link>
    </section>
  );
}