import React, { useState } from "react";
import "./TourPage.css";

function NotreDame() {
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", date: "", persons: 1, duration: "3h"
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Réservation envoyée pour ${formData.name} !`);
  };

  return (
    <div className="tour-page">

      <header className="tour-header">
        <h1>Notre-Dame</h1>
        <p>Découvrez la cathédrale historique de Paris.</p>
      </header>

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

      <section className="description-section">
        <h2>Description</h2>
        <p>Visite de Notre-Dame et de son architecture gothique.</p>
      </section>

      <section className="pricing-section">
        <h2>Prix</h2>
        <ul>
          <li>Notre-Dame : 25 € / personne</li>
        </ul>
      </section>

      <section className="booking-form-section">
        <h2>Réserver maintenant</h2>
        <form className="booking-form" onSubmit={handleSubmit}>
          <label>Nom
            <input type="text" name="name" onChange={handleChange} />
          </label>

          <label>Email
            <input type="email" name="email" onChange={handleChange} />
          </label>

          <button type="submit">Réserver</button>
        </form>
      </section>

    </div>
  );
}

export default NotreDame;
