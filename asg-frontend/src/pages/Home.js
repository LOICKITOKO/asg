import React, { useEffect } from "react";
import "./Home.css";
import BookingForm from "../components/BookingForm";

function Home() {

  // Animation au scroll
  useEffect(() => {
    const sections = document.querySelectorAll(".section");

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    });

    sections.forEach(section => observer.observe(section));
  }, []);

  return (
    <div className="home-container">

      {/* NAVIGATION FIXE */}
      <nav className="home-nav">
        <ul>
          <li><a href="#home">Accueil</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#booking">Réservations</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* BARRE RECHERCHE FIXE */}
      <div className="home-search-bar">
        <input type="text" placeholder="Rechercher un service..." />
        <button>🔍</button>
      </div>

      {/* HEADER */}
      <header className="home-header section" id="home">
        <h1>Bienvenue chez ASG Paris</h1>
        <p>Réservez vos visites, transports, hôtels et expériences facilement</p>
      </header>

      {/* BOOKING */}
      <section className="booking-section section" id="booking">
        <BookingForm />
      </section>

      {/* EXPÉRIENCES */}
      <section className="experiences-section section">
        <h2>Expériences & Activités</h2>
        <div className="cards">
          <div className="card">
            <div className="card-image"></div>
            <div className="card-title">Tour de Paris</div>
          </div>

          <div className="card">
            <div className="card-image"></div>
            <div className="card-title">Versailles</div>
          </div>

          <div className="card">
            <div className="card-image"></div>
            <div className="card-title">Mont-Saint-Michel</div>
          </div>
        </div>
      </section>

      {/* LIEUX */}
      <section className="locations-section section">
        <h2>Sites des lieux</h2>
        <div className="cards">
          <div className="card">
            <div className="card-image"></div>
            <div className="card-title">Tour Eiffel</div>
          </div>

          <div className="card">
            <div className="card-image"></div>
            <div className="card-title">Louvre</div>
          </div>

          <div className="card">
            <div className="card-image"></div>
            <div className="card-title">Notre-Dame</div>
          </div>
        </div>
      </section>

      {/* HÔTELS */}
      <section className="hotels-section section">
        <h2>Meilleurs hôtels</h2>
        <div className="cards">
          <div className="card">
            <div className="card-image"></div>
            <div className="card-title">Hôtel Paris</div>
          </div>

          <div className="card">
            <div className="card-image"></div>
            <div className="card-title">Hôtel Versailles</div>
          </div>

          <div className="card">
            <div className="card-image"></div>
            <div className="card-title">Hôtel Luxe</div>
          </div>
        </div>
      </section>

      {/* POURQUOI */}
      <section className="why-section section">
        <h2>Pourquoi choisir ASG ?</h2>
        <p>
          On s’occupe de tout : transport, visites, hôtels et expériences.
          Vous profitez, on gère le reste.
        </p>
      </section>

      {/* OFFRES */}
      <section className="offers-section section">
        <h2>Offres spéciales</h2>
        <div className="cards">
          <div className="card">
            <div className="card-image"></div>
            <div className="card-title">Pack Photos</div>
          </div>

          <div className="card">
            <div className="card-image"></div>
            <div className="card-title">Pack Influenceur</div>
          </div>

          <div className="card">
            <div className="card-image"></div>
            <div className="card-title">Pack Arrivée</div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="links-section section" id="contact">
        <h2>Liens utiles</h2>
        <ul>
          <li><a href="#">Qui sommes-nous</a></li>
          <li><a href="#">Notre site web</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </section>

      {/* FOOTER */}
      <footer className="home-footer">
        <p>© 2026 ASG Paris</p>
      </footer>

    </div>
  );
}

export default Home;
