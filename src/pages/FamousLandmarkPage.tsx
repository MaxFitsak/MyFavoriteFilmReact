import { Link } from "react-router-dom";
import type { LandmarkItem } from "../types/city";

interface FamousLandmarkPageProps {
  landmark: LandmarkItem;
}

export function FamousLandmarkPage({ landmark }: FamousLandmarkPageProps) {
  return (
    <section className="page-card">
      <h1 className="page-title">Найвідоміша пам'ятка: {landmark.title}</h1>
      <img
        src={landmark.imageUrl}
        alt={landmark.title}
        className="featured-img"
      />
      <p className="page-text">{landmark.description}</p>
      <Link to="/" className="back-btn">
        ← На головну
      </Link>
    </section>
  );
}