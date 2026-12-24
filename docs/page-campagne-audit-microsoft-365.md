# Page campagne — Audit Microsoft 365

Route : `/audit-microsoft-365`. Brouillon : ne pas fusionner avant test du parcours.

- **Audience :** dirigeants de PME de 10 à 250 salariés. Un premier diagnostic, pas un audit du tenant.
- **Agenda :** créer un planning Google Calendar de 15 minutes sur le calendrier qui prendra réellement les rendez-vous. Proposer deux plages récurrentes, Google Meet, 10 minutes de battement et un préavis de 24 h. Champs : prénom/nom, e-mail professionnel, entreprise, taille et priorité. Activer les confirmations et rappels si le compte le permet.
- Dans Google Calendar, ouvrir Partage → Intégration de site Web → Réservation intégrée et renseigner le `src` Google Calendar dans `NEXT_PUBLIC_AUDIT_BOOKING_URL`. Pas de lien Meet ni de calendrier privé. Source : https://support.google.com/calendar/answer/10733297?hl=fr .
- **VSL :** le texte de tournage est dans le bloc d'introduction de la page. Filmer en face caméra, environ 45 secondes. Déposer la vidéo dans `public/media/audit-microsoft-365.mp4` et les sous-titres correspondants dans `public/media/audit-microsoft-365.vtt` ; configurer `NEXT_PUBLIC_AUDIT_VIDEO_PATH=/media/audit-microsoft-365.mp4`.
- Tester sur Safari iPhone, Instagram et desktop : vidéo et sous-titres, affichage du calendrier, réservation réelle sur un créneau de test, fuseau, e-mail de confirmation et lien Meet. Supprimer le rendez-vous de test.
- Les clics sur le bouton ne sont pas des réservations. Ne pas envoyer un événement Meta de conversion avant une confirmation réelle. Valider la méthode d'attribution avant lancement des publicités.
