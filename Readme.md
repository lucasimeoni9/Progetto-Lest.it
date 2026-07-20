# Lest.it 🛍️

Un catalogo e-commerce frontend con prodotti dinamici, ricerca e filtri combinati.

Lest.it è un progetto realizzato durante il mio percorso da Full Stack Developer per approfondire JavaScript, manipolazione del DOM e gestione di dati provenienti da un file JSON.

---

## ✨ Il progetto

L'obiettivo era trasformare una pagina statica in un catalogo interattivo.

Gli annunci non sono inseriti direttamente nel codice HTML: vengono caricati da un file JSON, elaborati tramite JavaScript e mostrati dinamicamente all'interno della pagina.

L'utente può:

* visualizzare il catalogo dei prodotti;
* cercare un articolo tramite parola chiave;
* filtrare i risultati per categoria;
* selezionare un prezzo massimo;
* combinare più filtri contemporaneamente;
* consultare la pagina da desktop, tablet e smartphone.

Il risultato è una semplice interfaccia e-commerce che reagisce in tempo reale alle scelte dell'utente.

---

## 🧩 Funzionalità principali

* Caricamento dinamico dei prodotti
* Lettura dei dati da file JSON
* Generazione automatica delle card
* Ricerca tramite parola chiave
* Filtro per categoria
* Filtro per prezzo
* Combinazione simultanea dei filtri
* Ordinamento dei prodotti
* Aggiornamento dinamico dei contenuti
* Layout responsive
* Navbar interattiva durante lo scroll

---

## 🛠️ Tecnologie utilizzate

### Frontend

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge\&logo=html5\&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge\&logo=css3\&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge\&logo=bootstrap\&logoColor=white)
![JSON](https://img.shields.io/badge/JSON-000000?style=for-the-badge\&logo=json\&logoColor=white)

* Manipolazione del DOM
* Fetch API
* Array methods
* Event handling
* Responsive design
* CSS personalizzato

### Strumenti

![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge\&logo=git\&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge\&logo=github\&logoColor=white)
![Visual Studio Code](https://img.shields.io/badge/Visual_Studio_Code-007ACC?style=for-the-badge\&logo=visual-studio-code\&logoColor=white)

---

## 🎯 Cosa ho imparato

Questo progetto mi ha aiutato a comprendere come utilizzare JavaScript per generare e aggiornare contenuti senza doverli scrivere direttamente nell'HTML.

In particolare ho approfondito:

* utilizzo di `fetch()` per leggere dati esterni;
* gestione di array e oggetti JavaScript;
* utilizzo di `map()`, `filter()`, `sort()` e `forEach()`;
* creazione dinamica degli elementi HTML;
* gestione degli eventi;
* manipolazione del DOM;
* combinazione di più criteri di ricerca;
* separazione tra dati, struttura e logica;
* adattamento del layout ai diversi dispositivi;
* utilizzo di Git e GitHub per il versionamento.

La parte più importante è stata capire come partire da un insieme di dati e trasformarlo in un'interfaccia aggiornata in base alle azioni dell'utente.

---

## 👨‍💻 Il mio contributo

Ho realizzato la struttura delle pagine, organizzato i dati JSON e sviluppato la logica JavaScript utilizzata per mostrare e filtrare i prodotti.

Mi sono occupato di:

* creare la struttura HTML;
* realizzare e personalizzare le card;
* leggere gli annunci dal file JSON;
* generare dinamicamente i contenuti;
* sviluppare i filtri per categoria e prezzo;
* implementare la ricerca testuale;
* combinare più filtri;
* gestire le interazioni della navbar;
* rendere il progetto responsive;
* personalizzare l'interfaccia tramite CSS.

Lest.it rappresenta uno dei primi progetti in cui ho utilizzato JavaScript per gestire dati e contenuti dinamici.

---

## 📁 Struttura del progetto

```text
Progetto-Lest.it/
├── media/
├── Annunci.json
├── annunci.html
├── annunci.js
├── index.html
├── main.js
└── style.css
```

* `index.html` contiene la pagina principale.
* `annunci.html` contiene il catalogo e i relativi filtri.
* `Annunci.json` contiene i dati dei prodotti.
* `annunci.js` gestisce caricamento, rendering e filtri.
* `main.js` contiene le interazioni generali dell'interfaccia.
* `style.css` contiene gli stili personalizzati e le regole responsive.
* `media/` contiene immagini e risorse grafiche.

---

## 🚀 Avvio locale

### 1. Clona il repository

```bash
git clone https://github.com/lucasimeoni9/Progetto-Lest.it.git
cd Progetto-Lest.it
```

### 2. Avvia il progetto

Il progetto utilizza `fetch()` per leggere il file `Annunci.json`.

Per questo motivo è consigliato eseguirlo tramite un server locale invece di aprire direttamente il file HTML.

Puoi utilizzare:

```bash
npx serve .
```

Oppure, con Python:

```bash
python -m http.server 8000
```

Se utilizzi Visual Studio Code, puoi anche aprire `index.html` tramite l'estensione Live Server.

---

## 🔎 Cosa mostra questo progetto

Lest.it non vuole essere un e-commerce completo.

È un progetto frontend didattico che mostra la mia capacità di:

* lavorare con dati JSON;
* generare contenuti tramite JavaScript;
* creare filtri funzionanti;
* gestire eventi e interazioni;
* aggiornare dinamicamente il DOM;
* organizzare la logica di un piccolo catalogo;
* costruire un layout responsive;
* mantenere separati struttura, stile e comportamento.

Rappresenta il passaggio da una pagina puramente statica a un'interfaccia capace di reagire alle scelte dell'utente.

---

## 🔮 Prossimi miglioramenti

* Pagina di dettaglio per ogni prodotto
* Carrello degli acquisti
* Lista dei preferiti
* Ordinamento crescente e decrescente
* Messaggio dedicato alle ricerche senza risultati
* Salvataggio dei filtri selezionati
* Paginazione dei prodotti
* Miglioramento dell'accessibilità
* Ottimizzazione delle immagini
* Controllo delle performance tramite Lighthouse

---

## 📌 Stato del progetto

Il progetto è stato realizzato a scopo didattico durante il mio percorso di formazione.

Rappresenta uno dei primi esercizi in cui ho utilizzato JavaScript per leggere dati esterni, creare contenuti dinamici e gestire l'interazione dell'utente.

---

## 👤 Autore

**Luca Simeoni**

Junior Full Stack Developer interessato alla costruzione di interfacce semplici, dinamiche e facili da utilizzare.

[GitHub](https://github.com/lucasimeoni9)
