import React from "react";
import "./TourPage.css";

function PackArrivee() {
  return (
    <div className="tour-page">

      <div className="tour-header">
        <h1>Pack Arrivée</h1>
        <p>Accueil complet à Paris</p>
      </div>

      <section className="description-section">
        <h2>Description</h2>
        <p>Transport + guide dès votre arrivée.</p>
      </section>

      <section className="pricing-section">
        <h2>Prix</h2>
        <ul>
          <li>Pack : 180€</li>
        </ul>
      </section>

      <section className="media-section"><h2>Vidéos</h2>
        <div className="media-grid">
          <div className="media-placeholder">Vidéo</div>
        </div>
      </section>

      <section className="media-section"><h2>Photos</h2>
        <div className="media-grid">
          <div className="media-placeholder">photo 1</div>
	  <div className="media-placeholder">photo 2</div>
	  <div className="media-placeholder">photo 3</div>
        </div>
      </section>

      <section className="media-section"><h2>Souvenirs</h2>
        <div className="media-grid">
          <div className="media-placeholder">Souvenir</div>
        </div>
      </section>

      <section className="booking-form-section">
        <h2>Réserver</h2>
        <form className="booking-form">
          <input placeholder="Nom" />
          <input placeholder="Email" />
          <button>Réserver</button>
        </form>
      </section>

    </div>
  );
}

export default PackArrivee;
