
import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="home-page">

      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">USER MANAGEMENT SYSTEM</span>

          <h1>
            Üdvözöl a <span>UserManager</span>!
          </h1>

          <p>
            Egy egyszerű és modern alkalmazás,
            amellyel könnyedén megtekintheted
            és kezelheted a felhasználók adatait.
          </p>

          <Link to="/users" className="primary-button">
            Felhasználók megtekintése →
          </Link>
        </div>

        <div className="hero-card">
          <div className="hero-card-icon">👥</div>
          <h2>Felhasználók</h2>
          <p>
            Minden felhasználó adatai egy helyen,
            egyszerűen áttekinthető formában.
          </p>
        </div>
      </section>

      <section className="features">
        <h2>Mit tud az alkalmazás?</h2>

        <div className="feature-grid">

          <div className="feature-card">
            <div className="feature-icon">📋</div>
            <h3>Felhasználók listázása</h3>
            <p>
              Az összes felhasználó adatainak
              megtekintése egyetlen oldalon.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Részletes adatok</h3>
            <p>
              Egy adott felhasználó részletes
              adatainak megtekintése.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Egyszerű használat</h3>
            <p>
              Gyors navigáció és átlátható,
              modern felhasználói felület.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}
