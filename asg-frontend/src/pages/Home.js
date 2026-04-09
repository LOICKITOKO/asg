// src/pages/Home.js
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  // Etat pour afficher le menu réservation
  const [showMenu, setShowMenu] = useState(false);

  // Animation au scroll
  useEffect(() => {
    const sections = document.querySelectorAll(".section");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    });

    sections.forEach((section) => observer.observe(section));
  }, []);

  return (
    <div className="home-container">

      {/* NAVIGATION FIXE */}
      <nav className="home-nav">
        <ul>
          <li><a href="#home">Accueil</a></li>
          <li><a href="#services">Services</a></li>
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

      {/* BOUTON RESERVER */}
      <section className="booking-section section">
        <button 
          className="cta-button"
          onClick={() => setShowMenu(!showMenu)}
        >
          Réserver maintenant
        </button>

        {showMenu && (
          <div className="booking-menu">
            <h3>Choisissez une destination</h3>
            <ul>
              <li><Link to="/tour-paris">Tour de Paris</Link></li>
              <li><Link to="/versailles">Versailles</Link></li>
              <li><Link to="/mont-saint-michel">Mont-Saint-Michel</Link></li>
              <li><Link to="/tour-eiffel">Tour Eiffel</Link></li>
              <li><Link to="/louvre">Louvre</Link></li>
              <li><Link to="/notre-dame">Notre-Dame</Link></li>
              <li><Link to="/seine-croisiere">Croisière sur la Seine</Link></li>
              <li><Link to="/disneyland">Disneyland Paris</Link></li>
            </ul>
          </div>
        )}
      </section>

      {/* EXPÉRIENCES & ACTIVITÉS */}
      <section className="experiences-section section">
        <h2>Expériences & Activités</h2>
        <div className="cards">
          <div className="card">
            <Link to="/tour-paris">
              <div className="card-image"></div>
              <div className="card-title">Tour de Paris</div>
            </Link>
          </div>
          <div className="card">
            <Link to="/versailles">
              <div className="card-image"></div>
              <div className="card-title">Versailles</div>
            </Link>
          </div>
          <div className="card">
            <Link to="/mont-saint-michel">
              <div className="card-image"></div>
              <div className="card-title">Mont-Saint-Michel</div>
            </Link>
          </div>
        </div>
      </section>

      {/* SITES DES LIEUX */}
      <section className="locations-section section">
        <h2>Sites des lieux</h2>
        <div className="cards">
          <div className="card">
            <Link to="/tour-eiffel">
              <div className="card-image"></div>
              <div className="card-title">Tour Eiffel</div>
            </Link>
          </div>
          <div className="card">
            <Link to="/louvre">
              <div className="card-image"></div>
              <div className="card-title">Louvre</div>
            </Link>
          </div>
          <div className="card">
            <Link to="/notre-dame">
              <div className="card-image"></div>
              <div className="card-title">Notre-Dame</div>
            </Link>
          </div>
        </div>
      </section>

      {/* MEILLEURS HÔTELS */}
      <section className="hotels-section section">
        <h2>Meilleurs hôtels</h2>
        <div className="cards">
          <div className="card">
            <Link to="/hotel-paris">
              <div className="card-image"></div>
              <div className="card-title">Hôtel Paris</div>
            </Link>
          </div>
          <div className="card">
            <Link to="/hotel-versailles">
              <div className="card-image"></div>
              <div className="card-title">Hôtel Versailles</div>
            </Link>
          </div>
          <div className="card">
            <Link to="/hotel-luxe">
              <div className="card-image"></div>
              <div className="card-title">Hôtel Luxe</div>
            </Link>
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

      {/* OFFRES SPÉCIALES */}
      <section className="offers-section section">
        <h2>Offres spéciales</h2>
        <div className="cards">
          <div className="card">
            <Link to="/pack-photos">
              <div className="card-image"></div>
              <div className="card-title">Pack Photos</div>
            </Link>
          </div>
          <div className="card">
            <Link to="/pack-influenceur">
              <div className="card-image"></div>
              <div className="card-title">Pack Influenceur</div>
            </Link>
          </div>
          <div className="card">
            <Link to="/pack-arrivee">
              <div className="card-image"></div>
              <div className="card-title">Pack Arrivée</div>
            </Link>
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
