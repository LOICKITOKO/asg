import React, { useState } from "react";
import "./TourPage.css";

function Louvre() {
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", date: "", persons: 1, duration: "2h"
  });

  const handleChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});
  const handleSubmit = (e) => { e.preventDefault(); alert(`Réservation envoyée pour ${formData.name} !`); };

  return (
    <div className="tour-page">
      <header className="tour-header"><h1>Louvre</h1><p>Plongez dans l’art et l’histoire au musée le plus célèbre du monde.</p></header>
      <section className="media-section"><h2>Galerie</h2>
        <div className="media-grid">
          <div className="media-placeholder">Image / Vidéo 1</div>
          <div className="media-placeholder">Image / Vidéo 2</div>
          <div className="media-placeholder">Image / Vidéo 3</div>
        </div>
      </section>
      <section className="description-section"><h2>Description</h2>
        <p>Découvrez les chefs-d’œuvre, de la Joconde aux sculptures antiques et modernes.</p>
      </section>
      <section className="pricing-section"><h2>Prix</h2>
        <ul>
          <li>Adulte : 45 €</li>
          <li>Enfant : 25 €</li>
          <li>Durée : 2h à 4h selon votre choix</li>
        </ul>
      </section>
      <section className="booking-form-section">
        <h2>Réserver maintenant</h2>
        <form className="booking-form" onSubmit={handleSubmit}>
          <label>Nom : <input type="text" name="name" value={formData.name} onChange={handleChange} required /></label>
          <label>Email : <input type="email" name="email" value={formData.email} onChange={handleChange} required /></label>
          <label>Téléphone : <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required /></label>
          <label>Date : <input type="date" name="date" value={formData.date} onChange={handleChange} required /></label>
          <label>Nombre de personnes : <input type="number" name="persons" min="1" value={formData.persons} onChange={handleChange} required /></label>
          <label>Durée : <select name="duration" value={formData.duration} onChange={handleChange}><option value="2h">2h</option><option value="3h">3h</option><option value="4h">4h</option></select></label>
          <button type="submit">Réserver</button>
        </form>
      </section>
    </div>
  );
}

export default Louvre;
