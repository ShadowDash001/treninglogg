# Treningstracker

En enkel treningslogg i vanilla JavaScript. Du legger inn øvelser
med dato, sett, reps og vekt, og kan redigere eller slette dem.
Dataene lagres i localStorage, så de er der neste gang du åpner siden.

## Kjør den

Åpne `index7-trenintracker.html` i nettleseren. Ingen installasjon.

## Hvordan den er bygget

Koden er delt i tre etter MVC:

- `model7.js` — dataene
- `view7.js` — bygger HTML-en
- `controller7.js` — håndterer klikk og lagring

Viewet leser fra modellen og tegner hele siden på nytt ved hver endring.
Controlleren er det eneste som endrer dataene.

## Valg jeg tok

Jeg tegner hele siden på nytt i stedet for å oppdatere enkeltelementer.
Det gir mer kode som kjører, men gjør at skjermen aldri kan komme i utakt
med dataene.

localStorage i stedet for en server, fordi appen er personlig og kjører lokalt.
