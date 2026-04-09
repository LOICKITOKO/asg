import React from "react";
import "./TourPage.css";

function HotelLuxe() {
  return (
    <div className="tour-page">

      <div className="tour-header">
        <h1>Hôtel Luxe</h1>
        <p>Expérience haut de gamme à Paris</p>
      </div>

      <section className="description-section">
        <h2>Description</h2>
        <p>Hôtel 5 étoiles avec spa, piscine et services premium.</p>
      </section>

      <section className="pricing-section">
        <h2>Prix</h2>
        <ul>
          <li>Suite : 300€</li>
          <li>VIP : 500€</li>
        </ul>
      </section>

      <section className="media-section"><h2>Vidéos</h2>
        <div className="media-grid">
          <div className="media-placeholder">Vidéo 1</div>
          <div className="media-placeholder">Vidéo 2</div>
        </div>
      </section>

      <section className="media-section"><h2>Photos</h2>
        <div className="media-grid">
          <div className="media-placeholder">Photo 1</div>
          <div className="media-placeholder">Photo 2</div>
	  <div className="media-placeholder">Photo 3</div>
        </div>
      </section>

      <section className="media-section"><h2>Souvenirs</h2>
        <div className="media-grid">
          <div className="media-placeholder">Souvenir 1</div>
	  <div className="media-placeholder">Souvenir 2</div>
        </div>
      </section>

      <section className="booking-form-section">
        <h2>Réserver</h2>
        <form className="booking-form">
          <input placeholder="Nom" />
          <input placeholder="Email" />
          <input type="date" />
          <input type="number" placeholder="Personnes" />
          <button>Réserver</button>
        </form>
      </section>

    </div>
  );
}

export default HotelLuxe;
