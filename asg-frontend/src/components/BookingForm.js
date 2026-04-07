import React, { useState, useEffect } from "react";
import axios from "axios";
import "./BookingForm.css";

const BookingForm = () => {
  const [services, setServices] = useState([]);
  const [formData, setFormData] = useState({
    service: "",
    name: "",
    email: "",
    phone: "",
    date: "",
    notes: "",
  });

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/services/") // URL de ton API
      .then((res) => setServices(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Réservation envoyée :", formData);
    // Ici tu peux faire un POST vers ton endpoint bookings si tu veux enregistrer
    alert("Réservation envoyée !");
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <h2>Réserver un service</h2>

      <label>Service :</label>
      <select name="service" value={formData.service} onChange={handleChange} required>
        <option value="">-- Choisissez un service --</option>
        {services.map((s) => (
          <option key={s.id} value={s.id}>
            {s.title} ({s.price}€)
          </option>
        ))}
      </select>

      <label>Nom :</label>
      <input type="text" name="name" value={formData.name} onChange={handleChange} required />

      <label>Email :</label>
      <input type="email" name="email" value={formData.email} onChange={handleChange} required />

      <label>Téléphone :</label>
      <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />

      <label>Date :</label>
      <input type="date" name="date" value={formData.date} onChange={handleChange} required />

      <label>Notes :</label>
      <textarea name="notes" value={formData.notes} onChange={handleChange}></textarea>

      <button type="submit">Réserver</button>
    </form>
  );
};

export default BookingForm;
