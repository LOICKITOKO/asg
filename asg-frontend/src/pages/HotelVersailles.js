import React from "react";
import "./TourPage.css";

function HotelVersailles() {
  return (
    <div className="tour-page">

      <div className="tour-header">
        <h1>Hôtel Versailles</h1>
        <p>Un séjour royal près du château</p>
      </div>

      <section className="description-section">
        <h2>Description</h2>
        <p>Hôtel élégant avec vue sur Versailles.</p>
      </section>

      <section className="pricing-section">
        <h2>Prix</h2>
        <ul>
          <li>Chambre simple : 130€</li>
          <li>Chambre luxe : 220€</li>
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

export default HotelVersailles;
