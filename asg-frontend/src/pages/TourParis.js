import React, { useState } from "react";
import "./TourPage.css";

function TourParis() {
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", date: "", persons: 1, duration: "3h"
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); alert(`Réservation envoyée pour ${formData.name} !`); };

  return (
    <div className="tour-page">
      <header className="tour-header">
        <h1>Tour de Paris</h1>
        <p>Découvrez Paris comme jamais auparavant.</p>
      </header>

      {/* SECTION VIDEOS */}
      <section className="media-section">
        <h2>Vidéos</h2>
        <div className="media-grid">
          <div className="media-placeholder">Vidéo 1</div>
          <div className="media-placeholder">Vidéo 2</div>
        </div>
      </section>

      {/* SECTION PHOTOS */}
      <section className="media-section">
        <h2>Photos</h2>
        <div className="media-grid">
          <div className="media-placeholder">Photo 1</div>
          <div className="media-placeholder">Photo 2</div>
          <div className="media-placeholder">Photo 3</div>
        </div>
      </section>

      {/* SECTION SOUVENIRS */}
      <section className="media-section">
        <h2>Souvenirs</h2>
        <div className="media-grid">
          <div className="media-placeholder">Souvenir 1</div>
          <div className="media-placeholder">Souvenir 2</div>
        </div>
      </section>

      {/* DESCRIPTION */}
      <section className="description-section">
        <h2>Description</h2>
        <p>Balade guidée dans les monuments et lieux emblématiques de Paris.</p>
      </section>

      {/* PRIX */}
      <section className="pricing-section">
        <h2>Prix</h2>
        <ul>
          <li>Tour de Paris : 50 € / personne</li>
          <li>Durée : 3h</li>
        </ul>
      </section>

      {/* FORMULAIRE RESERVATION */}
      <section className="booking-form-section">
        <h2>Réserver maintenant</h2>
        <form className="booking-form" onSubmit={handleSubmit}>
          <label>Nom : <input type="text" name="name" value={formData.name} onChange={handleChange} required /></label>
          <label>Email : <input type="email" name="email" value={formData.email} onChange={handleChange} required /></label>
          <label>Téléphone : <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required /></label>
          <label>Date : <input type="date" name="date" value={formData.date} onChange={handleChange} required /></label>
          <label>Nombre de personnes : <input type="number" name="persons" min="1" value={formData.persons} onChange={handleChange} required /></label>
          <label>Durée :
            <select name="duration" value={formData.duration} onChange={handleChange}>
              <option value="3h">3h</option>
            </select>
          </label>
          <button type="submit">Réserver</button>
        </form>
      </section>
    </div>
  );
}

export default TourParis;
