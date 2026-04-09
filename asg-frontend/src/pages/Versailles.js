import React from "react";
import "./TourPage.css"; // même CSS pour toutes les pages

function Versailles() {
  return (
    <div className="tour-page">
      {/* HEADER */}
      <div className="tour-header">
        <h1>Versailles</h1>
        <p>Découvrez le Château et les jardins de Versailles</p>
      </div>

      {/* DESCRIPTION */}
      <section className="description-section">
        <h2>Description</h2>
        <p>
          Château de Versailles, ses jardins magnifiques et ses fontaines impressionnantes.
          Explorez l’histoire et profitez de visites guidées.
        </p>
      </section>

      {/* PRICING */}
      <section className="pricing-section">
        <h2>Prix</h2>
        <ul>
          <li>Adulte : 50€</li>
          <li>Enfant : 25€</li>
          <li>Visite guidée : +20€</li>
        </ul>
      </section>

      {/* MÉDIAS */}
      <section className="media-section">
        <h2>Vidéos</h2>
        <div className="media-grid">
          <div className="media-placeholder">Vidéo 1</div>
          <div className="media-placeholder">Vidéo 2</div>
        </div>
      </section>

      <section className="media-section">
        <h2>Photos</h2>
        <div className="media-grid">
          <div className="media-placeholder">Photo 1</div>
          <div className="media-placeholder">Photo 2</div>
	  <div className="media-placeholder">Photo 3</div>
        </div>
      </section>

      <section className="media-section">
        <h2>Souvenirs</h2>
        <div className="media-grid">
          <div className="media-placeholder">Souvenir 1</div>
          <div className="media-placeholder">Souvenir 2</div>
        </div>
      </section>

      {/* FORMULAIRE RÉSERVATION */}
      <section className="booking-form-section">
        <h2>Réserver maintenant</h2>
        <form className="booking-form">
          <label>
            Nom complet
            <input type="text" placeholder="Votre nom" />
          </label>
          <label>
            Email
            <input type="email" placeholder="Votre email" />
          </label>
          <label>
            Nombre de personnes
            <input type="number" placeholder="Nombre de personnes" />
          </label>
          <label>
            Date
            <input type="date" />
          </label>
          <label>
            Durée (heures)
            <input type="number" placeholder="Durée" />
          </label>
          <button type="submit">Réserver</button>
        </form>
      </section>
    </div>
  );
}

export default Versailles;
