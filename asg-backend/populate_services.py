import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "asg_config.settings")
django.setup()

from services.models import Service

services = [
    {"title": "Tour de Paris", "description": "Visite guidée des principaux monuments de Paris (Tour Eiffel, Louvre, Notre-Dame…)", "price": 80, "image": "/images/tour_paris.jpg", "type": "Visite"},
    {"title": "Château de Versailles", "description": "Excursion avec guide au Château de Versailles et ses jardins", "price": 100, "image": "/images/versailles.jpg", "type": "Visite"},
    {"title": "Mont-Saint-Michel", "description": "Excursion d’une journée au Mont-Saint-Michel avec transport inclus", "price": 120, "image": "/images/mont_saint_michel.jpg", "type": "Visite"},
    {"title": "Navette aéroport", "description": "Transport depuis ou vers l’aéroport de Paris (CDG / ORY)", "price": 50, "image": "/images/navette.jpg", "type": "Transport"},
    {"title": "Course VTC", "description": "Course ponctuelle en voiture avec chauffeur pour tout déplacement en ville", "price": 30, "image": "/images/vtc.jpg", "type": "Transport"},
    {"title": "Réservation hôtel 3*", "description": "Réservation hôtel 3 étoiles à Paris avec confirmation instantanée", "price": 70, "image": "/images/hotel.jpg", "type": "Hôtel"},
    {"title": "Pack visite + photos", "description": "Visite guidée avec photos professionnelles pour garder un souvenir", "price": 120, "image": "/images/pack_photos.jpg", "type": "Photo / Vidéo"},
    {"title": "Pack influenceur", "description": "Accompagnement pour création de contenu réseaux sociaux durant la visite", "price": 150, "image": "/images/influenceur.jpg", "type": "Photo / Vidéo"},
    {"title": "Pack arrivée à Paris", "description": "Accueil à l’aéroport + transport + visite rapide + vidéo souvenir", "price": 200, "image": "/images/pack_arrivee.jpg", "type": "Pack complet"},
    {"title": "Excursion journée complète", "description": "Visite guidée de Paris + déjeuner + transport inclus", "price": 180, "image": "/images/excursion.jpg", "type": "Pack complet"},
    {"title": "Croisière sur la Seine", "description": "Balade en bateau avec guide pour découvrir Paris depuis la Seine", "price": 60, "image": "/images/seine.jpg", "type": "Visite"},
    {"title": "Musée du Louvre", "description": "Visite guidée du Louvre avec billet inclus", "price": 50, "image": "/images/louvre.jpg", "type": "Visite"},
]

for s in services:
    Service.objects.create(**s)

print("✅ Tous les services ASG ont été ajoutés à la base !")
