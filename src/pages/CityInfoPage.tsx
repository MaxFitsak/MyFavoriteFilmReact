import { Link } from "react-router-dom";

interface CityInfoPageProps {
  name: string;
  country: string;
  foundedYear: number;
  summary: string;
}

export function CityInfoPage({
  name,
  country,
  foundedYear,
  summary,
}: CityInfoPageProps) {
  return (
    <section className="page-card">
      <h1 className="page-title">Інформація про місто: {name}</h1>
      <div className="info-badges">
        <div className="badge">Країна: {country}</div>
        <div className="badge">Рік заснування: {foundedYear} р.</div>
      </div>
      <p className="page-text">{summary}</p>
      <Link to="/" className="back-btn">
        ← На головну
      </Link>
    </section>
  );
}