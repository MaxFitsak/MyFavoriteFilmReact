import { Link } from "react-router-dom";

interface HomePageProps {
  cityName: string;
}

export function HomePage({ cityName }: HomePageProps) {
  return (
    <section className="hero">
      <h1>{cityName}</h1>
      <p>Оберіть розділ, щоб дізнатися більше про серце Прикарпаття</p>

      <div className="menu-grid">
        <Link to="/info" className="menu-card">
          <div>
            <h3>Інформація про місто</h3>
            <p>Історія, рік заснування та короткий опис.</p>
          </div>
          <span>Переглянути →</span>
        </Link>

        <Link to="/famous" className="menu-card">
          <div>
            <h3>Найвідоміша пам'ятка</h3>
            <p>Головний символ та візитівка міста.</p>
          </div>
          <span>Переглянути →</span>
        </Link>

        <Link to="/landmarks" className="menu-card">
          <div>
            <h3>Інші пам'ятки</h3>
            <p>Цікаві локації для прогулянок та відпочинку.</p>
          </div>
          <span>Переглянути →</span>
        </Link>

        <Link to="/photos" className="menu-card">
          <div>
            <h3>Фотографії міста</h3>
            <p>Атмосферні кадри Івано-Франківська.</p>
          </div>
          <span>Переглянути →</span>
        </Link>
      </div>
    </section>
  );
}