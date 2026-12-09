# Firebase aktivieren
1. https://console.firebase.google.com/ öffnen, eigenes Projekt anlegen (Spark, ohne Analytics).
2. Web-App registrieren, Konfigurationsobjekt kopieren.
3. Authentication → Sign-in method: Anonymous und Email/Password aktivieren. Unter Users ein eigenes Organisator-Konto erstellen und UID kopieren. Passwort niemals ins Repository schreiben.
4. Authentication → Settings → Authorized domains: bammbammoriginal.github.io hinzufügen.
5. Firestore Database in einer EU-Region im Produktionsmodus erstellen.
6. In firestore.rules REPLACE_WITH_ORGANIZER_UID durch die UID ersetzen und den vollständigen Inhalt in Firestore → Rules veröffentlichen. Regeln vor produktiver Nutzung testen.
7. In firebase-config.js firebaseConfig = null durch das Web-Konfigurationsobjekt und organizerUid durch die UID ersetzen. Kein Service-Account-Schlüssel nötig.
8. Teilnehmeransicht mit einem anonymen Testnutzer testen, Admin-Login und unerlaubte Zugriffe prüfen. Testdaten löschen.
9. Nach Kampagnenende spätestens 31.01.2027 Teilnehmer samt Unterkollektionen und Roster löschen.

Die Website ist ohne Firebase spielbar; Rückmeldungen werden dann nicht zentral gespeichert. Vorschau schreibt keine Live-Daten. Platzvergabe erfolgt manuell durch die Leitung. Lösungsversuche sind freiwillig; clientseitig gemeldete Richtigkeit ist nicht manipulationssicher. Kein automatischer Versand und keine automatische Datenlöschung. 
