import React, { useState } from "react";
import "./TourPage.css";

function Louvre() {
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
        <h1>Louvre</h1>
        <p>Découvrez le plus grand musée du monde.</p>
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
        <p>Visite du Louvre et de ses œuvres célèbres.</p>
      </section>

      <section className="pricing-section">
        <h2>Prix</h2>
        <ul>
          <li>Louvre : 40 € / personne</li>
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

export default Louvre;
