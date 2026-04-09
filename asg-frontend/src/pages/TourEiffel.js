import React from "react";
import "./TourPage.css";

function TourEiffel() {
  return (
    <div className="tour-page">
      {/* HEADER */}
      <div className="tour-header">
        <h1>Tour Eiffel</h1>
        <p>Visitez le monument emblématique de Paris</p>
      </div>

      {/* DESCRIPTION */}
      <section className="description-section">
        <h2>Description</h2>
        <p>
          Montez au sommet de la Tour Eiffel et admirez Paris depuis les hauteurs.
        </p>
      </section>

      {/* PRICING */}
      <section className="pricing-section">
        <h2>Prix</h2>
        <ul>
          <li>Adulte : 25€</li>
          <li>Enfant : 12€</li>
          <li>Accès sommet : +10€</li>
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

export default TourEiffel;
