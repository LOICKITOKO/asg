import React from "react";
import "./TourPage.css";

function PackInfluenceur() {
  return (
    <div className="tour-page">

      <div className="tour-header">
        <h1>Pack Influenceur</h1>
        <p>Création de contenu pour réseaux sociaux</p>
      </div>

      <section className="description-section">
        <h2>Description</h2>
        <p>Vidéo + photos dans les lieux emblématiques de Paris.</p>
      </section>

      <section className="pricing-section">
        <h2>Prix</h2>
        <ul>
          <li>Pack : 150€</li>
        </ul>
      </section>

      <section className="media-section"><h2>Vidéos</h2>
        <div className="media-grid">
          <div className="media-placeholder">Vidéo 1</div>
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

export default PackInfluenceur;
