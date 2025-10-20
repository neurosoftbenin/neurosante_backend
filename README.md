# 🏥 Module Clinique – AppointmentApp Backend

## 📦 Description
Ce module gère les cliniques dans l'application de prise de rendez-vous médical. Il permet à chaque clinique de créer son profil, définir ses spécialités, ses disponibilités et gérer ses créneaux de rendez-vous.

---

## 🧩 Fonctionnalités

- Création de compte clinique
- Ajout de spécialités (ex : pédiatrie, dermatologie)
- Définition des jours et heures disponibles
- Limitation du nombre de rendez-vous par jour et par patient
- Mise à jour des informations du profil
- Visualisation des rendez-vous

---

## 📁 Structure du module

- Dossier SRC -> controllers/, models/, routes/, services/

## 🔐 Sécurité
- Authentification via JWT.
- Middleware pour faire le lien entre requêtes et réponses.

## 📮 Endpoints (exemples)
__________________________________________________________
Méthode 	|Route	                |Description
POST	    |/clinique/register	    |Inscription
PUT	        |/clinique/update	    |Mise à jour du profil
GET	        |/clinique/rdv	        |Liste des rendez-vous
POST	    |/clinique/specialites	|Ajout de spécialités

## Base de données

- clinique
- spécialités
- patient
- rendez-vous
- disponibilités
