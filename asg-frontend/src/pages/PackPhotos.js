import React from "react";
import "./TourPage.css";

function PackPhotos() {
  return (
    <div className="tour-page">

      <div className="tour-header">
        <h1>Pack Photos</h1>
        <p>Immortalisez votre séjour à Paris</p>
      </div>

      <section className="description-section">
        <h2>Description</h2>
        <p>Photographe professionnel pendant votre visite.</p>
      </section>

      <section className="pricing-section">
        <h2>Prix</h2>
        <ul>
          <li>Pack : 90€</li>
        </ul>
      </section>

      <section className="media-section"><h2>Vidéos</h2>
        <div className="media-grid">
          <div className="media-placeholder">Vidéo</div>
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
          <input type="date" />
          <button>Réserver</button>
        </form>
      </section>

    </div>
  );
}

export default PackPhotos;
