// src/pages/Home.js
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {

  const [showMenu, setShowMenu] = useState(false);
  const [lang, setLang] = useState("FR");

  // 🌍 MULTI LANGUE GLOBAL
  const t = {
    FR: {
      contact: "Nous contacter",
      gift: "Idées cadeaux",
      account: "Mon compte",
      cart: "Mon panier",
      choose: "Choisissez une destination"
    },
    EN: {
      contact: "Contact us",
      gift: "Gift ideas",
      account: "My account",
      cart: "My cart",
      choose: "Choose a destination"
    },
    ES: {
      contact: "Contáctanos",
      gift: "Ideas de regalos",
      account: "Mi cuenta",
      cart: "Mi carrito",
      choose: "Elige un destino"
    },
    PT: {
      contact: "Contacte-nos",
      gift: "Ideias de presentes",
      account: "Minha conta",
      cart: "Meu carrinho",
      choose: "Escolha um destino"
    },
    IT: {
      contact: "Contattaci",
      gift: "Idee regalo",
      account: "Il mio account",
      cart: "Il mio carrello",
      choose: "Scegli una destinazione"
    },
    RU: {
      contact: "Связаться с нами",
      gift: "Идеи подарков",
      account: "Мой аккаунт",
      cart: "Моя корзина",
      choose: "Выберите направление"
    },
    ZH: {
      contact: "联系我们",
      gift: "礼品创意",
      account: "我的账户",
      cart: "我的购物车",
      choose: "选择目的地"
    }
  };

  const tr = t[lang];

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

      {/* TOP BAR (REMPLACE NAV) */}
      <header className="home-topbar">

        {/* BURGER */}
        <div className="burger" onClick={() => setShowMenu(!showMenu)}>
          ☰
        </div>

        {/* LINKS */}
        <nav className="top-nav">
          <a href="#contact">{tr.contact}</a>
          <a href="#gift">{tr.gift}</a>
          <a href="#account">{tr.account}</a>
          <a href="#cart">{tr.cart}</a>
        </nav>

        {/* LANGUAGE SELECT */}
        <select value={lang} onChange={(e) => setLang(e.target.value)}>
          <option value="FR">FR</option>
          <option value="EN">EN</option>
          <option value="ES">ES</option>
          <option value="PT">PT</option>
          <option value="IT">IT</option>
          <option value="RU">RU</option>
          <option value="ZH">ZH</option>
        </select>

      </header>

      {/* MENU BURGER (STYLE RESERVATION) */}
      {showMenu && (
        <div className="booking-menu">
          <h3>{tr.choose}</h3>
          <ul>
            <li><Link to="/tour-paris">Tour de Paris</Link></li>
            <li><Link to="/versailles">Versailles</Link></li>
            <li><Link to="/mont-saint-michel">Mont-Saint-Michel</Link></li>
            <li><Link to="/tour-eiffel">Tour Eiffel</Link></li>
            <li><Link to="/louvre">Louvre</Link></li>
            <li><Link to="/notre-dame">Notre-Dame</Link></li>
            <li><Link to="/seine-croisiere">Croisière Seine</Link></li>
            <li><Link to="/disneyland">Disneyland Paris</Link></li>
          </ul>
        </div>
      )}

      {/* ===== TON CONTENU ORIGINAL RESTE INTACT ===== */}

      <header className="home-header section" id="home">
        <h1>Bienvenue chez ASG Paris</h1>
        <p>Réservez vos visites, transports, hôtels et expériences facilement</p>
      </header>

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
          <li><a href="#">Qui sommes nous</a></li>
          <li><a href="#">Instagram</a></li>
          <li><a href="#">Facebook</a></li>
	  <li><a href="#">TikTok</a></li>
	  <li><a href="#">FAQ</a></li>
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
