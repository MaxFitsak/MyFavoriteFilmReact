import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { ifCityData } from "./data/cityData";
import { HomePage } from "./pages/HomePage";
import { CityInfoPage } from "./pages/CityInfoPage";
import { FamousLandmarkPage } from "./pages/FamousLandmarkPage";
import { LandmarksPage } from "./pages/LandmarksPage";
import { PhotosPage } from "./pages/PhotosPage";
import "./App.css";

export function App() {
  return (
    <BrowserRouter>
      <div className="app-wrapper">
        <header className="navbar">
          <Link to="/" className="nav-brand">
            {ifCityData.name}
          </Link>
          <nav className="nav-links">
            <Link to="/" className="nav-link">
              Головна
            </Link>
            <Link to="/info" className="nav-link">
              Про місто
            </Link>
            <Link to="/famous" className="nav-link">
              Головна пам'ятка
            </Link>
            <Link to="/landmarks" className="nav-link">
              Інші пам'ятки
            </Link>
            <Link to="/photos" className="nav-link">
              Фото
            </Link>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<HomePage cityName={ifCityData.name} />} />
            <Route
              path="/info"
              element={
                <CityInfoPage
                  name={ifCityData.name}
                  country={ifCityData.country}
                  foundedYear={ifCityData.foundedYear}
                  summary={ifCityData.summary}
                />
              }
            />
            <Route
              path="/famous"
              element={<FamousLandmarkPage landmark={ifCityData.famousLandmark} />}
            />
            <Route
              path="/landmarks"
              element={<LandmarksPage landmarks={ifCityData.otherLandmarks} />}
            />
            <Route
              path="/photos"
              element={<PhotosPage photos={ifCityData.photos} />}
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;