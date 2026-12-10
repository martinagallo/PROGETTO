# Random User Viewer

Sito web che mostra profili casuali generati dall’API pubblica di [Random User](https://randomuser.me/). Il progetto è composto da cinque pagine HTML, un foglio di stile, un file JavaScript e una cartella con le icone.

## Funzionalità

- **Home:** mostra le persone in un ventaglio di schede. È possibile selezionare una persona cliccando sulla sua scheda, usando i pulsanti di navigazione oppure le frecce della tastiera.
- **Informazioni personali:** le sei icone permettono di visualizzare nome, email, data di nascita, indirizzo, telefono e password.
- **Filtri:** nella Home si può scegliere quante persone caricare (da 1 a 100), il genere e una o più nazionalità. I filtri vengono applicati premendo **Carica persone**.
- **User list:** mostra l’elenco delle persone caricate.
- **User photos:** mostra le fotografie divise tra donne e uomini.
- **Stats & graphs:** presenta il numero di persone, le età medie, la persona più giovane e quella più anziana, la distribuzione per genere, le fasce d’età e le nazionalità.
- **Tema chiaro/scuro:** il tema scelto viene salvato nel browser.
- **Layout responsive:** il menu e i contenuti si adattano anche agli schermi più piccoli.

## Pagine

- `index.html`: pagina principale con ventaglio, scheda personale, navigazione e filtri.
- `lista.html`: elenco delle persone.
- `foto.html`: galleria fotografica divisa per genere.
- `statistiche.html`: statistiche e grafici.
- `copyright.html`: informazioni sulla provenienza dei dati.

## File del progetto

| File o cartella | Contenuto |
|---|---|
| `index.html` | Home e filtri |
| `lista.html` | Elenco delle persone |
| `foto.html` | Galleria delle fotografie |
| `statistiche.html` | Statistiche e grafici |
| `copyright.html` | Nota sul copyright |
| `style.css` | Grafica, tema scuro e regole responsive |
| `script.js` | Funzioni JavaScript utilizzate dalle pagine |
| `immagini/` | Sei icone SVG: persona, email, calendario, posizione, telefono e password |

Tutti i file devono mantenere questa organizzazione nella stessa cartella principale, con le icone dentro `immagini/`.

## API e libreria utilizzata

I dati vengono richiesti a `https://randomuser.me/api/`. Le pagine che caricano i dati includono Axios tramite CDN; Axios viene utilizzato per effettuare le richieste HTTP.

I parametri principali dell’API sono:

| Parametro | Significato |
|---|---|
| `results` | Numero di persone da generare |
| `gender` | `male` oppure `female`; se non viene specificato, possono comparire entrambi |
| `nat` | Codici delle nazionalità separati da virgola |

Esempio di richiesta:

`https://randomuser.me/api/?results=10&gender=male&nat=de,fr`

Il filtro permette di selezionare una o più delle 21 nazionalità supportate dalla versione 1.4 dell’API: Australia (`au`), Brasile (`br`), Canada (`ca`), Svizzera (`ch`), Germania (`de`), Danimarca (`dk`), Spagna (`es`), Finlandia (`fi`), Francia (`fr`), Regno Unito (`gb`), Irlanda (`ie`), India (`in`), Iran (`ir`), Messico (`mx`), Paesi Bassi (`nl`), Norvegia (`no`), Nuova Zelanda (`nz`), Serbia (`rs`), Turchia (`tr`), Ucraina (`ua`) e Stati Uniti (`us`). L’Italia non è tra le nazionalità attualmente supportate da questa API.

## Come funziona JavaScript

Il file `script.js` è collegato a tutte le pagine. All’avvio controlla quale elemento principale è presente nella pagina e richiama la funzione corrispondente.

Le variabili principali sono:

- `persone`: array con i profili ricevuti dall’API o recuperati dal browser.
- `indice`: posizione della persona attualmente selezionata.
- `campo`: indice dell’informazione personale visualizzata nella scheda.

Le funzioni principali sono:

- `creaUrl()`: legge i filtri selezionati e costruisce l’indirizzo della richiesta API.
- `carica()`: richiede nuovi profili, aggiorna la pagina e salva i dati.
- `salvaPersone()` e `leggiPersone()`: salvano e recuperano i profili tramite `localStorage`, così le pagine possono utilizzare gli stessi dati.
- `mostraPersona()` e `mostraCampo()`: aggiornano le informazioni della persona selezionata.
- `vai()`: cambia la persona visualizzata.
- `creaVentaglio()` e `aggiornaVentaglio()`: creano e dispongono le schede a ventaglio.
- `mostraLista()`, `mostraFoto()` e `mostraStatistiche()`: costruiscono i contenuti delle altre pagine.

Il tema viene salvato in `localStorage` separatamente dai profili.

## Avvio del progetto

1. Mantieni tutti i file HTML, `script.js` e `style.css` nella stessa cartella.
2. Inserisci la cartella `immagini` nella stessa posizione.
3. Apri `index.html` con il browser.
4. Assicurati di avere una connessione a Internet, necessaria per caricare Axios e ottenere i profili dall’API.

Per pubblicare il sito su un servizio di hosting, carica la stessa struttura di file e cartelle nello spazio web.
