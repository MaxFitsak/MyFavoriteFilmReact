import { Link } from "react-router-dom";
import type { LandmarkItem } from "../types/city";

interface LandmarksPageProps {
  landmarks: LandmarkItem[];
}

export function LandmarksPage({ landmarks }: LandmarksPageProps) {
  return (
    <section className="page-card">
      <h1 className="page-title">Інші пам'ятки міста</h1>
      <div className="cards-grid">
        {landmarks.map((item) => (
          <div key={item.id} className="item-card">
            <img src={item.imageUrl} alt={item.title} />
            <div className="item-card-body">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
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