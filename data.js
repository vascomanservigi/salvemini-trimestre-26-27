const ICONS = {
  home: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-6h6v6"/></svg>`,
  diritto: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>`,
  "economia-aziendale": `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/></svg>`,
  "economia-politica": `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>`,
  italiano: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>`,
  storia: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/></svg>`,
  matematica: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 7V4H6l6 8-6 8h12v-3"/></svg>`,
  inglese: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`,
  "scienze-motorie": `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m6.5 6.5 11 11"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/><path d="m18 22 4-4"/><path d="m2 6 4-4"/><path d="m3 10 7-7"/><path d="m14 21 7-7"/></svg>`
};

const QUADERNI = [
  {
    id: "diritto",
    codice: "1.1",
    materia: "Diritto",
    titolo: "§ Dispensa Parziale Trimestre Diritto",
    area: "Materie d'indirizzo",
    accentBg: "#DCEAF7",
    accentInk: "#2C5282",
    dot: "#3B6E9C",
    condiviso: true,
    sintesi: "In questa dispensa del trimestre (ITE G. Salvemini) vengono affrontati i seguenti argomenti: la definizione giuridica di imprenditore e i quattro requisiti fondamentali, la spendita del nome e l'imprenditore occulto, la pubblicità legale, il piccolo imprenditore (artigiani, coltivatori diretti, piccoli commercianti) e l'imprenditore agricolo; le classificazioni dell'impresa e l'impresa familiare; lo statuto dell'imprenditore commerciale (Registro delle Imprese, scritture contabili e collaboratori); l'azienda, l'avviamento, il trasferimento d'azienda e i segni distintivi (ditta, insegna, marchio).",
    moduli: [
      {
        titolo: "Modulo 1 · Imprenditore",
        capitoli: [
          {
            titolo: "Capitolo 1: IMPRENDITORE",
            paragrafi: [
              { livello: 2, codice: "1.1", voce: "La definizione giuridica e i quattro requisiti fondamentali" },
              { livello: 2, codice: "1.2", voce: "Il principio della spendita del nome e l'imprenditore occulto" },
              { livello: 2, codice: "1.3", voce: "La pubblicità legale: efficacia costitutiva e dichiarativa" },
              { livello: 2, codice: "1.4", voce: "Il piccolo imprenditore (art. 2083 c.c.)" },
              { livello: 3, codice: "1.4.1", voce: "Gli artigiani" },
              { livello: 3, codice: "1.4.2", voce: "I coltivatori diretti del fondo e i piccoli commercianti" },
              { livello: 2, codice: "1.5", voce: "L'imprenditore agricolo (art. 2135 c.c.)" }
            ]
          },
          {
            titolo: "Capitolo 2: IMPRESA",
            paragrafi: [
              { livello: 2, codice: "2.2", voce: "Le classificazioni dell'impresa" },
              { livello: 3, codice: "2.2.1", voce: "In base all'attività svolta" },
              { livello: 3, codice: "2.2.2", voce: "In base alla dimensione" },
              { livello: 3, codice: "2.2.3", voce: "In base alla natura giuridica" },
              { livello: 2, codice: "2.3", voce: "Approfondimento: l'impresa familiare" },
              { livello: 3, codice: "2.3.1", voce: "I soggetti tutelati" },
              { livello: 3, codice: "2.3.2", voce: "I diritti dei familiari lavoratori" }
            ]
          },
          {
            titolo: "Capitolo 3: IMPRENDITORE COMMERCIALE",
            paragrafi: [
              { livello: 2, codice: "3.1", voce: "Chi è l'imprenditore commerciale (art. 2195 c.c.)" },
              { livello: 2, codice: "3.2", voce: "Gli obblighi dello Statuto dell'imprenditore commerciale" },
              { livello: 3, codice: "3.2.1", voce: "L'iscrizione nel Registro delle Imprese" },
              { livello: 3, codice: "3.2.2", voce: "La tenuta delle scritture contabili" },
              { livello: 3, codice: "3.2.3", voce: "Efficacia probatoria delle scritture contabili" },
              { livello: 3, codice: "3.2.4", voce: "I collaboratori dell'imprenditore commerciale" }
            ]
          },
          {
            titolo: "Capitolo 4: L'AZIENDA E IL SUO TRASFERIMENTO",
            paragrafi: [
              { livello: 2, codice: "4.2", voce: "L'avviamento" },
              { livello: 2, codice: "4.3", voce: "Il trasferimento dell'azienda" },
              { livello: 2, codice: "4.4", voce: "I segni distintivi dell'azienda" },
              { livello: 3, codice: "4.4.1", voce: "La ditta" },
              { livello: 3, codice: "4.4.2", voce: "L'insegna" },
              { livello: 3, codice: "4.4.3", voce: "Il marchio" }
            ]
          }
        ]
      }
    ],
    url: "https://docs.google.com/document/d/1RlrvYq8vqqWhSt7rKWuOXY-BAnvoIJ7syb0Hx9afTDg/edit?tab=t.zgina9vi4cf0#heading=h.bvev78lgnsfm"
  },
  {
    id: "economia-aziendale",
    codice: "1.2",
    materia: "Economia Aziendale",
    titolo: "§ Dispensa Parziale Trimestre Economia Aziendale",
    area: "Materie d'indirizzo",
    accentBg: "#DCEAF7",
    accentInk: "#2C5282",
    dot: "#3B6E9C",
    condiviso: true,
    sintesi: "In questa dispensa del trimestre (ITE G. Salvemini) vengono affrontati i seguenti argomenti: la chiusura dell'esercizio al 31/12 (inventario e situazione contabile per totali e per saldi); le scritture di completamento (fatture da emettere/ricevere, interessi, premi, TFR), di integrazione (ratei, svalutazione crediti, fondi rischi e oneri), di rettifica (risconti e rimanenze di magazzino) e di ammortamento; la chiusura generale dei conti e la capitalizzazione dell'utile; la costituzione delle società (art. 2247 c.c.), la distinzione tra SRL e SPA, la destinazione dell'utile (riserve e dividendi) e la copertura della perdita d'esercizio.",
    moduli: [
      {
        titolo: "Modulo 1 · Scritture di Assestamento (Chiusura al 31/12)",
        capitoli: [
          {
            titolo: "Capitolo 1: LA CHIUSURA DELL'ESERCIZIO",
            paragrafi: [
              { livello: 2, codice: "1.1", voce: "Definizione e Obiettivi al 31/12" },
              { livello: 2, codice: "1.2", voce: "Cos'è e come funziona l'inventario?" }
            ]
          },
          {
            titolo: "Capitolo 2: SITUAZIONE CONTABILE E CONTI DI MASTRO",
            paragrafi: [
              { livello: 2, codice: "2.1", voce: "Cos'è la situazione contabile?" },
              { livello: 2, codice: "2.2", voce: "Le 2 forme della Situazione Contabile" },
              { livello: 3, codice: "2.2.1", voce: "Per Totali (a sezioni accostate)" },
              { livello: 3, codice: "2.2.2", voce: "Per Saldi o Eccedenze (a sezioni divise)" }
            ]
          },
          {
            titolo: "Capitolo 3: SCRITTURE DI COMPLETAMENTO",
            paragrafi: [
              { livello: 2, codice: "3.1", voce: "Che cosa sono le Scritture di Completamento?" },
              { livello: 2, codice: "3.2", voce: "Fatture da Ricevere e Fatture da Emettere" },
              { livello: 2, codice: "3.3", voce: "Interessi Bancari sul Conto Corrente" },
              { livello: 2, codice: "3.4", voce: "Premi e Provvigioni di Fine Anno" },
              { livello: 2, codice: "3.5", voce: "Trattamento di Fine Rapporto (TFR)" }
            ]
          },
          {
            titolo: "Capitolo 4: LE SCRITTURE DI INTEGRAZIONE",
            paragrafi: [
              { livello: 2, codice: "4.1", voce: "Cosa significa Integrare?" },
              { livello: 2, codice: "4.2", voce: "I Ratei: La misura del tempo" },
              { livello: 2, codice: "4.3", voce: "Svalutazione Crediti e Stralcio" },
              { livello: 2, codice: "4.4", voce: "Fondi Rischi e Oneri" }
            ]
          },
          {
            titolo: "Capitolo 5: LE SCRITTURE DI RETTIFICA",
            paragrafi: [
              { livello: 2, codice: "5.1", voce: "Che cos'è la Rettifica?" },
              { livello: 2, codice: "5.2", voce: "I Risconti: Rinviare i costi e i ricavi anticipati" },
              { livello: 3, codice: "5.2.1", voce: "Distinzione Fondamentale" },
              { livello: 2, codice: "5.3", voce: "Le Rimanenze Finali di Magazzino" }
            ]
          },
          {
            titolo: "Capitolo 6: LE SCRITTURE DI AMMORTAMENTO",
            paragrafi: [
              { livello: 2, codice: "6.1", voce: "La Logica dell'Ammortamento" },
              { livello: 2, codice: "6.2", voce: "Il Calcolo e la Procedura Indiretta" }
            ]
          },
          {
            titolo: "Capitolo 7: CHIUSURA DEI CONTI",
            paragrafi: [
              { livello: 2, codice: "7.1", voce: "L'Epilogo dei Conti Economici al Conto Economico" },
              { livello: 3, codice: "7.1.1", voce: "Meccanismo contabile in Partita Doppia" },
              { livello: 2, codice: "7.2", voce: "Rilevazione del Risultato d'Esercizio (Utile o Perdita)" },
              { livello: 2, codice: "7.3", voce: "Chiusura generale dei Conti Patrimoniali e del PN" },
              { livello: 3, codice: "7.3.1", voce: "Il meccanismo di chiusura (la regola pratica)" },
              { livello: 3, codice: "7.3.2", voce: "La gestione dei conti con alternanza di saldo" },
              { livello: 2, codice: "7.4", voce: "La capitalizzazione dell'Utile" }
            ]
          }
        ]
      },
      {
        titolo: "Modulo 2 · Le Società",
        capitoli: [
          {
            titolo: "Capitolo 8: FASE COSTITUTIVA DELLE SOCIETÀ",
            paragrafi: [
              { livello: 2, codice: "8.1", voce: "Che cos'è una società? L'art. 2247 del Codice Civile" },
              { livello: 2, codice: "8.2", voce: "Le tre grandi famiglie di società" },
              { livello: 3, codice: "8.2.1", voce: "Personalità giuridica e rischio per i soci" },
              { livello: 3, codice: "8.2.2", voce: "Scegliere tra SRL e SPA: quote, azioni e dimensioni" }
            ]
          },
          {
            titolo: "Capitolo 9: SOCIETÀ DI CAPITALI",
            paragrafi: [
              { livello: 2, codice: "9.1", voce: "Personalità giuridica e autonomia patrimoniale perfetta" },
              { livello: 2, codice: "9.2", voce: "Le due forme principali: SRL e SPA" }
            ]
          },
          {
            titolo: "Capitolo 10 (SPA): FASE DI COSTITUZIONE",
            paragrafi: [
              { livello: 2, codice: "10.1", voce: "La sottoscrizione e i conferimenti iniziali" },
              { livello: 2, codice: "10.2", voce: "Lo svincolo del 25% e il richiamo dei versamenti residui" },
              { livello: 2, codice: "10.3", voce: "Costi di impianto (parcella del notaio) e imposte di fine anno" }
            ]
          },
          {
            titolo: "Capitolo 11 (SPA): LA DESTINAZIONE DELL'UTILE",
            paragrafi: [
              { livello: 2, codice: "11.1", voce: "La cascata delle riserve e i vincoli di legge" },
              { livello: 2, codice: "11.2", voce: "Dividendi, arrotondamenti e tassazione (Nettisti vs Lordisti)" }
            ]
          },
          {
            titolo: "Capitolo 12 (SPA): LA PERDITA D'ESERCIZIO",
            paragrafi: [
              { livello: 2, codice: "12.1", voce: "Il rinvio al futuro (Perdita portata a nuovo)" },
              { livello: 2, codice: "12.2", voce: "La copertura mediante utilizzo delle riserve" },
              { livello: 2, codice: "12.3", voce: "La riduzione del Capitale Sociale e il reintegro da parte dei soci" }
            ]
          }
        ]
      }
    ],
    url: "https://docs.google.com/document/d/1-A0eGuXJ86jGUlCVl-_Cv82RdDnWiTRVK6iHgh4DAdM/edit?tab=t.ao36h2y8lsi7#heading=h.bvev78lgnsfm"
  },
  {
    id: "economia-politica",
    codice: "1.3",
    materia: "Economia Politica",
    titolo: "§ Dispensa Parziale Trimestre Economia Politica",
    area: "Materie d'indirizzo",
    accentBg: "#DCEAF7",
    accentInk: "#2C5282",
    dot: "#3B6E9C",
    condiviso: true,
    sintesi: "In questa dispensa del trimestre (ITE G. Salvemini) vengono affrontati i seguenti argomenti: il passaggio dalla micro alla macroeconomia e l'evoluzione verso lo Stato misto; i quattro fallimenti del mercato (monopoli, esternalità, beni pubblici puri, asimmetria informativa); gli strumenti della politica economica (fiscale, industriale, monetaria e dei redditi), il Welfare State e i principi costituzionali; la Contabilità Nazionale (ISTAT, SEC 2010), i grandi aggregati (PIL, PNL, RN), il metodo del valore aggiunto, la differenza tra PIL nominale e reale e il modello reddito-spesa di Keynes.",
    moduli: [
      {
        titolo: "Modulo 1 · La Macroeconomia",
        capitoli: [
          {
            titolo: "Capitolo 1: LA MACROECONOMIA E IL RUOLO DELLO STATO",
            paragrafi: [
              { livello: 2, codice: "1.1", voce: "Dalla Micro alla Macroeconomia: Le Grandezze Aggregate" },
              { livello: 2, codice: "1.2", voce: "L'Evoluzione dei Modelli Economici e la Nascita dello Stato Misto" },
              { livello: 2, codice: "1.3", voce: "Perché lo Stato Interviene nell'Economia?" },
              { livello: 2, codice: "1.4", voce: "I quattro Fallimenti del Mercato" },
              { livello: 3, codice: "1.4.1", voce: "Monopoli e Assenza di Concorrenza Perfetta" },
              { livello: 3, codice: "1.4.2", voce: "Le Esternalità" },
              { livello: 3, codice: "1.4.3", voce: "Beni Pubblici Puri" },
              { livello: 3, codice: "1.4.4", voce: "Asimmetria Informativa" },
              { livello: 2, codice: "1.5", voce: "Sostenere l'Economia: La Politica Economica" },
              { livello: 2, codice: "1.6", voce: "I quattro Strumenti della Politica Economica" },
              { livello: 3, codice: "1.6.1", voce: "Politica Fiscale" },
              { livello: 3, codice: "1.6.2", voce: "Politica Industriale" },
              { livello: 3, codice: "1.6.3", voce: "Politica Monetaria" },
              { livello: 3, codice: "1.6.4", voce: "Politica dei Redditi" },
              { livello: 2, codice: "1.7", voce: "Welfare State e Principi Costituzionali" }
            ]
          },
          {
            titolo: "Capitolo 2: LA CONTABILITÀ NAZIONALE",
            paragrafi: [
              { livello: 2, codice: "2.1", voce: "ISTAT, SEC 2010 e i tre grandi aggregati (PIL, PNL, RN)" },
              { livello: 2, codice: "2.2", voce: "Il Calcolo degli Aggregati e il Metodo del Valore Aggiunto" },
              { livello: 2, codice: "2.3", voce: "Il PIL Pro Capite e la Distinzione tra PIL Nominale e PIL Reale" },
              { livello: 2, codice: "2.4", voce: "Dal Reddito Nazionale Lordo al Reddito Nazionale Disponibile" },
              { livello: 2, codice: "2.5", voce: "Il Modello Reddito-Spesa di Keynes" }
            ]
          }
        ]
      }
    ],
    url: "https://docs.google.com/document/d/13PdL9KjrDptDHCUkFnxyN6S2LP6dHtZ0ykRqw58p-e8/edit?tab=t.kd8bzgbkyk1o#heading=h.bvev78lgnsfm"
  },
  {
    id: "italiano",
    codice: "2.1",
    materia: "Italiano",
    titolo: "§ Dispensa Parziale Trimestre Italiano",
    area: "Area umanistica",
    accentBg: "#F5EBDC",
    accentInk: "#7A5828",
    dot: "#B88B4A",
    condiviso: true,
    sintesi: "In questa dispensa del trimestre (ITE G. Salvemini) vengono affrontati i seguenti argomenti: Niccolò Machiavelli (vita, politica come scienza autonoma, virtù e fortuna, Lettera a Vettori, Il Principe, confronto con Dante e analisi di Gabriele Pedullà); il Barocco (contesto storico, Controriforma, perdita delle certezze); Galileo Galilei (metodo scientifico, Il Saggiatore e Vita di Galileo di Brecht); Giovan Battista Marino (poetica della meraviglia); Miguel de Cervantes (Don Chisciotte); l'Illuminismo, Montesquieu (separazione dei poteri), Rousseau (buon selvaggio e disuguaglianza), Carlo Goldoni (riforma del teatro e La Locandiera) e Giuseppe Parini (Le Odi e Il Giorno).",
    moduli: [
      {
        titolo: "Modulo 0 · Niccolò Machiavelli",
        capitoli: [
          {
            titolo: "Capitolo 1: PROFILO BIOGRAFICO E CONTESTO STORICO",
            paragrafi: [
              { livello: 2, codice: "1.1", voce: "La Formazione e gli Anni della Cancelleria (1469-1512)" },
              { livello: 2, codice: "1.2", voce: "La Crisi, l'Esilio e la Maturità Scrittoria (1512-1527)" }
            ]
          },
          {
            titolo: "Capitolo 2: LA POLITICA COME SCIENZA AUTONOMA",
            paragrafi: [
              { livello: 2, codice: "2.1", voce: "Autonomia della Politica dalla Morale e dalla Religione" },
              { livello: 2, codice: "2.2", voce: "Il Metodo della \"Realtà Effettuale\"" },
              { livello: 2, codice: "2.3", voce: "La differenza tra Virtù e Fortuna" }
            ]
          },
          {
            titolo: "Capitolo 3: L'EPISTOLARIO E LA LETTERA A F. VETTORI",
            paragrafi: [
              { livello: 2, codice: "3.1", voce: "Inquadramento dell'Epistolario" },
              { livello: 2, codice: "3.2", voce: "La Lettera del 10 Dicembre 1513 a Francesco Vettori" },
              { livello: 2, codice: "3.3", voce: "La Struttura Bipartita della Giornata" }
            ]
          },
          {
            titolo: "Capitolo 4: IL PRINCIPE",
            paragrafi: [
              { livello: 2, codice: "4.1", voce: "Genere, Stile e Struttura Operativa" },
              { livello: 2, codice: "4.2", voce: "Capitolo XXV (La Gestione della Fortuna)" }
            ]
          },
          {
            titolo: "Capitolo 5: IL CONFRONTO CON DANTE",
            paragrafi: [
              { livello: 2, codice: "5.1", voce: "Le due mentalità opposte" }
            ]
          },
          {
            titolo: "Capitolo 6: L'ANALISI DI GABRIELE PEDULLÀ",
            paragrafi: [
              { livello: 2, codice: "6.1", voce: "Il Ruolo della \"Prudenza Politica\" e la Lettura delle Crisi" },
              { livello: 2, codice: "6.2", voce: "Riforme di Sistema contro i \"Palliativi\" Provvisori" },
              { livello: 2, codice: "6.3", voce: "Decadenza Morale, Coesione Sociale e la Virtù della Lotta" }
            ]
          }
        ]
      },
      {
        titolo: "Modulo 1 · Il Barocco",
        capitoli: [
          {
            titolo: "Capitolo 7: IL BAROCCO",
            paragrafi: [
              { livello: 2, codice: "7.1", voce: "Origine del Termine e Significato" },
              { livello: 2, codice: "7.2", voce: "Il Contesto Storico, la Chiesa e la Controriforma" },
              { livello: 2, codice: "7.3", voce: "La Rivoluzione Scientifica e la Perdita delle Certezze" },
              { livello: 2, codice: "7.4", voce: "La Nuova Visione della Realtà e i Temi Letterari" },
              { livello: 2, codice: "7.5", voce: "Gli Intellettuali, le Accademie e il Gusto dell'Inedito" }
            ]
          },
          {
            titolo: "Capitolo 8: GALILEO GALILEI",
            paragrafi: [
              { livello: 2, codice: "8.1", voce: "Galileo Galilei e la Prosa Scientifica" },
              { livello: 2, codice: "8.2", voce: "Il Metodo Scientifico e l'Autonomia della Scienza" },
              { livello: 2, codice: "8.3", voce: "L'opera \"Il Saggiatore\"" },
              { livello: 2, codice: "8.4", voce: "L'opera \"Vita di Galileo\" di Bertolt Brecht" }
            ]
          },
          {
            titolo: "Capitolo 9: GIOVAN BATTISTA MARINO",
            paragrafi: [
              { livello: 2, codice: "9.1", voce: "Una vita movimentata e anticonformista" },
              { livello: 2, codice: "9.2", voce: "La poetica: la regola della \"Meraviglia\" e il \"Rampino\"" },
              { livello: 2, codice: "9.3", voce: "Lo stile alla prova: l'analisi del sonetto \"Onde dorate\"" }
            ]
          },
          {
            titolo: "Capitolo 10: MIGUEL DE CERVANTES",
            paragrafi: [
              { livello: 2, codice: "10.1", voce: "Il Seicento e il ritorno del romanzo" },
              { livello: 2, codice: "10.2", voce: "Don Chisciotte: un eroe tra ironia e malinconia" },
              { livello: 2, codice: "10.3", voce: "Realtà o finzione? La grande domanda del Barocco" },
              { livello: 2, codice: "10.4", voce: "La battaglia contro i mulini a vento" },
              { livello: 2, codice: "10.5", voce: "L'eredità di Cervantes: da Manzoni a Pirandello" }
            ]
          }
        ]
      },
      {
        titolo: "Modulo 2 · Illuminismo",
        capitoli: [
          {
            titolo: "Capitolo 11: ILLUMINISMO",
            paragrafi: [
              { livello: 2, codice: "11.1", voce: "L'uscita dallo stato di minorità e il \"lume della ragione\"" },
              { livello: 2, codice: "11.2", voce: "Ottimismo, Laicizzazione e Diritti dell'Uomo" },
              { livello: 2, codice: "11.3", voce: "Chi erano gli Illuministi: i Philosophes e le Riforme dall'Alto" },
              { livello: 2, codice: "11.4", voce: "Letteratura e Diritto: due strade a confronto" }
            ]
          },
          {
            titolo: "Capitolo 12: MONTESQUIEU",
            paragrafi: [
              { livello: 2, codice: "12.1", voce: "Un intellettuale moderato" },
              { livello: 2, codice: "12.2", voce: "Le tre forme di governo e i loro principi" },
              { livello: 2, codice: "12.3", voce: "La separazione dei poteri" },
              { livello: 2, codice: "12.4", voce: "L'eredità di Montesquieu: lo Stato di diritto e le Costituzioni moderne" }
            ]
          },
          {
            titolo: "Capitolo 13: JEAN-JACQUES ROUSSEAU",
            paragrafi: [
              { livello: 2, codice: "13.1", voce: "Origine dell'ineguaglianza e proprietà privata" },
              { livello: 2, codice: "13.2", voce: "Il Mito del \"Buon Selvaggio\" e la \"Giovinezza del Mondo\"" },
              { livello: 2, codice: "13.3", voce: "Le Influenze Esercitate da Rousseau" },
              { livello: 2, codice: "13.4", voce: "I Classici Parlano al Presente: Pregiudizi e Antropologia" }
            ]
          },
          {
            titolo: "Capitolo 14: CARLO GOLDONI",
            paragrafi: [
              { livello: 2, codice: "14.1", voce: "Carlo Goldoni: la vita come osservazione del mondo" },
              { livello: 2, codice: "14.2", voce: "La Riforma Goldoniana del Teatro" },
              { livello: 2, codice: "14.3", voce: "Il capolavoro: \"La Locandiera\"" }
            ]
          },
          {
            titolo: "Capitolo 15: GIUSEPPE PARINI",
            paragrafi: [
              { livello: 2, codice: "15.1", voce: "L'Illuminismo moderato e la fisiocrazia" },
              { livello: 2, codice: "15.2", voce: "Le Odi" },
              { livello: 2, codice: "15.3", voce: "Il capolavoro: Il Giorno" },
              { livello: 2, codice: "15.4", voce: "Il confronto nel Novecento: Alberto Arbasino" }
            ]
          }
        ]
      }
    ],
    url: "https://docs.google.com/document/d/10nRFUeNxNayB02NUl2YpHOHziblpdfrXYTH5yC_VUQQ/edit?tab=t.4ox90arjbhpd#heading=h.bvev78lgnsfm"
  },
  {
    id: "storia",
    codice: "2.2",
    materia: "Storia",
    titolo: "§ Dispensa Parziale Trimestre Storia",
    area: "Area umanistica",
    accentBg: "#F5EBDC",
    accentInk: "#7A5828",
    dot: "#B88B4A",
    condiviso: true,
    sintesi: "In questa dispensa del trimestre (ITE G. Salvemini) vengono affrontati i seguenti argomenti: il Seicento (Guerra dei Trent'anni, Pace di Westfalia, modelli di governo, società di Antico Regime, crisi demografica, mercantilismo e commercio triangolare, Rivoluzione Scientifica con Galileo, Hobbes e Locke); il Settecento (Guerre di Successione spagnola, polacca e austriaca, Guerra dei Sette Anni, scomparsa della Polonia); l'Illuminismo (lume della ragione, Enciclopedia, Illuminismo italiano, liberismo e dispotismo illuminato); la Rivoluzione Americana (cause, indipendenza e Costituzione federale) e la Rivoluzione Francese (Stati Generali, presa della Bastiglia, Costituzione del 1791, club politici, Terrore, Robespierre e Direttorio).",
    moduli: [
      {
        titolo: "6 · Il Seicento",
        capitoli: [
          {
            titolo: "Capitolo 1: IL QUADRO POLITICO",
            paragrafi: [
              { livello: 2, codice: "1.1", voce: "La Guerra dei Trent'anni e la Pace di Westfalia" },
              { livello: 2, codice: "1.2", voce: "Modelli di Governo" },
              { livello: 2, codice: "1.3", voce: "La Riorganizzazione delle Potenze Europee" },
              { livello: 3, codice: "1.3.1", voce: "La Spagna" },
              { livello: 3, codice: "1.3.2", voce: "L'Italia" },
              { livello: 3, codice: "1.3.3", voce: "Il nord-ovest europeo" },
              { livello: 3, codice: "1.3.4", voce: "La Russia" },
              { livello: 3, codice: "1.3.5", voce: "La Prussia" },
              { livello: 2, codice: "1.4", voce: "Struttura Sociale dell'Antico Regime" },
              { livello: 3, codice: "1.4.1", voce: "Il Clero (Primo Stato)" },
              { livello: 3, codice: "1.4.2", voce: "La nobiltà (Secondo Stato)" },
              { livello: 3, codice: "1.4.3", voce: "Il Terzo Stato (terzo ordine)" }
            ]
          },
          {
            titolo: "Capitolo 2: ECONOMIA, DEMOGRAFIA E SOCIETÀ",
            paragrafi: [
              { livello: 2, codice: "2.1", voce: "La Crisi Demografica e la Nuova Geografia del Commercio" },
              { livello: 2, codice: "2.2", voce: "Mercantilismo e il Commercio Triangolare" }
            ]
          },
          {
            titolo: "Capitolo 3: RIVOLUZIONE SCIENTIFICA E GALILEO GALILEI",
            paragrafi: [
              { livello: 2, codice: "3.1", voce: "La Nuova Visione dell'Universo" },
              { livello: 2, codice: "3.2", voce: "Galileo Galilei e la Fondazione del Metodo Scientifico" },
              { livello: 2, codice: "3.3", voce: "Gli avanzamenti nelle scienze mediche" }
            ]
          },
          {
            titolo: "Capitolo 4: EVOLUZIONE DELLA FILOSOFIA POLITICA",
            paragrafi: [
              { livello: 2, codice: "4.1", voce: "Thomas Hobbes e l'Assolutismo del Leviatano (1651)" },
              { livello: 2, codice: "4.2", voce: "John Locke e le Basi del Liberalismo" }
            ]
          }
        ]
      },
      {
        titolo: "7 · Il Settecento",
        capitoli: [
          {
            titolo: "Capitolo 5: GUERRE DI SUCCESSIONE",
            paragrafi: [
              { livello: 2, codice: "5.1", voce: "Quadro politico del settecento" },
              { livello: 2, codice: "5.2", voce: "La Guerra di Successione Spagnola" },
              { livello: 2, codice: "5.3", voce: "La Guerra di Successione Polacca" },
              { livello: 2, codice: "5.4", voce: "La Guerra di Successione Austriaca" },
              { livello: 2, codice: "5.5", voce: "La Seconda Guerra del Nord" },
              { livello: 2, codice: "5.6", voce: "La Guerra dei Sette Anni" },
              { livello: 2, codice: "5.7", voce: "La scomparsa della Polonia e l'assetto italiano" }
            ]
          },
          {
            titolo: "Capitolo 6: ILLUMINISMO",
            paragrafi: [
              { livello: 2, codice: "6.1", voce: "Origine del movimento e il \"Lume della Ragione\"" },
              { livello: 2, codice: "6.2", voce: "L'ottimismo illuminista, la bontà naturale e la felicità" },
              { livello: 2, codice: "6.3", voce: "Laicizzazione della cultura e la Religione Naturale" },
              { livello: 2, codice: "6.4", voce: "Uguaglianza, Cosmopolitismo e rottura con l'Ancien Régime" },
              { livello: 2, codice: "6.5", voce: "I Protagonisti dell'Illuminismo e le Nuove Dottrine Politiche" },
              { livello: 2, codice: "6.6", voce: "I Canali di Diffusione e l'Enciclopedia (1751-1772)" },
              { livello: 2, codice: "6.7", voce: "L'Illuminismo in Italia: Milano e Napoli" },
              { livello: 2, codice: "6.8", voce: "Le Nuove Teorie Economiche: il Liberismo" },
              { livello: 2, codice: "6.9", voce: "Il Dispotismo Illuminato e le Riforme del Settecento" }
            ]
          },
          {
            titolo: "Capitolo 7: RIVOLUZIONE AMERICANA",
            paragrafi: [
              { livello: 2, codice: "7.1", voce: "Le origini: i primi coloni e la società americana" },
              { livello: 2, codice: "7.2", voce: "Le differenze tra le colonie del Nord e del Sud" },
              { livello: 2, codice: "7.3", voce: "Le cause e lo scoppio della Guerra d'Indipendenza" },
              { livello: 2, codice: "7.4", voce: "Gli ideali illuministi e il primo esempio di decolonizzazione" },
              { livello: 2, codice: "7.5", voce: "L'organizzazione del nuovo Stato: Federazione e divisione dei poteri" }
            ]
          },
          {
            titolo: "Capitolo 8: RIVOLUZIONE FRANCESE",
            paragrafi: [
              { livello: 2, codice: "8.1", voce: "Che cos'è una rivoluzione e qual è il contesto storico" },
              { livello: 2, codice: "8.2", voce: "La crisi economica, sociale e l'abbrutimento popolare" },
              { livello: 2, codice: "8.3", voce: "I tentativi di riforma falliti e la convocazione degli Stati Generali" },
              { livello: 2, codice: "8.4", voce: "Lo scontro sul voto, l'Assemblea Nazionale e il Giuramento della Pallacorda" },
              { livello: 2, codice: "8.5", voce: "La presa della Bastiglia, la \"Grande Paura\" e i sanculotti" },
              { livello: 2, codice: "8.6", voce: "La fase monarchico-costituzionale e la Costituzione del 1791" },
              { livello: 2, codice: "8.7", voce: "La Costituzione civile del clero" },
              { livello: 2, codice: "8.8", voce: "I club politici: la nascita della destra, del centro e della sinistra" },
              { livello: 2, codice: "8.9", voce: "La guerra, la Prima Repubblica e il periodo del Terrore" },
              { livello: 2, codice: "8.10", voce: "I tre protagonisti: Robespierre, Danton e Marat" },
              { livello: 2, codice: "8.11", voce: "La fine del Terrore: il 9 Termidoro e il Direttorio" }
            ]
          }
        ]
      }
    ],
    url: "https://docs.google.com/document/d/18CmP3zS5urDbwisL8d9hpRN3QzPAnbaT_K6VGEdMbz4/edit?tab=t.yz8gv6c30fjg#heading=h.bvev78lgnsfm"
  },
  {
    id: "matematica",
    codice: "2.3",
    materia: "Matematica",
    titolo: "§ Dispensa Parziale Trimestre Matematica",
    area: "Area scientifica",
    accentBg: "#E1EFE8",
    accentInk: "#2F664D",
    dot: "#4D8B6F",
    condiviso: true,
    sintesi: "In questa dispensa del trimestre (ITE G. Salvemini) vengono affrontati i seguenti argomenti: il ripasso iniziale (equazioni binomie di grado pari, scomposizioni, disequazioni fratte e sistemi, parabola sul piano cartesiano e dominio di una funzione algebrica); gli esponenziali (funzione esponenziale, proprietà delle potenze, esponenti irrazionali, grafico di y = a^x, equazioni e disequazioni esponenziali elementari); i logaritmi (definizione, prime equazioni logaritmiche con incognita all'argomento, al logaritmo o alla base, grafico e dominio della funzione logaritmica).",
    moduli: [
      {
        titolo: "Modulo 0 · Ripasso e Consolidamento",
        capitoli: [
          {
            titolo: "Capitolo 0: RIPASSO E CONSOLIDAMENTO",
            paragrafi: [
              { livello: 2, codice: "0.1", voce: "Equazioni binomie di grado pari e scomposizioni" },
              { livello: 2, codice: "0.2", voce: "Disequazioni, fratte e sistemi" },
              { livello: 2, codice: "0.3", voce: "La parabola sul piano cartesiano" },
              { livello: 2, codice: "0.4", voce: "Il dominio di una funzione algebrica" }
            ]
          }
        ]
      },
      {
        titolo: "Modulo 1 · Gli Esponenziali",
        capitoli: [
          {
            titolo: "Capitolo 1: GLI ESPONENZIALI",
            paragrafi: [
              { livello: 2, codice: "1.2", voce: "La funzione esponenziale e i tipi di esponente" },
              { livello: 2, codice: "1.3", voce: "Ripasso: Le Proprietà delle Potenze" },
              { livello: 2, codice: "1.4", voce: "Esponenti Irrazionali" },
              { livello: 2, codice: "1.5", voce: "Come si comporta il grafico di y = a^x?" },
              { livello: 2, codice: "1.6", voce: "Equazioni e disequazioni esponenziali elementari" }
            ]
          }
        ]
      },
      {
        titolo: "Modulo 2 · I Logaritmi",
        capitoli: [
          {
            titolo: "Capitolo 2: I LOGARITMI",
            paragrafi: [
              { livello: 2, codice: "2.2", voce: "Significato e definizione di logaritmo" },
              { livello: 2, codice: "2.3", voce: "Come si risolvono le prime equazioni logaritmiche?" },
              { livello: 3, codice: "2.3.1", voce: "Quando l'incognita è l'argomento (b)" },
              { livello: 3, codice: "2.3.2", voce: "Quando l'incognita è il logaritmo (x)" },
              { livello: 3, codice: "2.3.3", voce: "Quando l'incognita è la base (a)" },
              { livello: 2, codice: "2.4", voce: "Grafico e analisi della funzione logaritmica" },
              { livello: 2, codice: "2.5", voce: "Il dominio di una funzione logaritmica" }
            ]
          }
        ]
      }
    ],
    url: "https://docs.google.com/document/d/1u3oM-1iAs6zAhCOIx9LSgMaYb33__PqOIGHsmBgLLSE/edit?tab=t.mov764wsxami#heading=h.bvev78lgnsfm"
  },
  {
    id: "inglese",
    codice: "2.4",
    materia: "Inglese",
    titolo: "§ Dispensa Parziale Trimestre Inglese",
    area: "Lingua straniera",
    accentBg: "#F5E2E0",
    accentInk: "#843D38",
    dot: "#B86B65",
    condiviso: true,
    sintesi: "In questa dispensa del trimestre (ITE G. Salvemini) vengono affrontati i seguenti argomenti: i verbi modali al presente e al passato (possibilità, abilità, permesso, obbligo, divieto, necessità, consigli e rimpianti) con tabella riassuntiva e Financial Vocabulary; i Conditionals (Zero, First, Second e Third Conditional), le alternative a 'if', le strutture 'I wish / If only' e gli Useful Linkers; il Health Vocabulary e la lettura 'Health and Medicine in a Dystopian Future'.",
    moduli: [
      {
        titolo: "Unit 5 · Modal Verbs",
        capitoli: [
          {
            titolo: "Chapter 1: GENERAL RULES",
            paragrafi: [
              { livello: 2, codice: "1", voce: "Definition & Core Function" }
            ]
          },
          {
            titolo: "Chapter 2: MODAL VERBS IN PRESENT",
            paragrafi: [
              { livello: 2, codice: "2.1", voce: "Expressing possibility, ability & permission" },
              { livello: 2, codice: "2.2", voce: "Obligation, prohibition, necessity & advice" }
            ]
          },
          {
            titolo: "Chapter 3: MODAL VERBS IN THE PAST",
            paragrafi: [
              { livello: 2, codice: "3.1", voce: "Ability" },
              { livello: 2, codice: "3.2", voce: "Obligation & Prohibition" },
              { livello: 2, codice: "3.3", voce: "Lack of Obligation & Necessity" },
              { livello: 2, codice: "3.4", voce: "Advice & Regrets" }
            ]
          },
          {
            titolo: "Chapter 4: SUMMARY TABLE & VOCABULARY",
            paragrafi: [
              { livello: 2, codice: "4.1", voce: "Summary Table" },
              { livello: 2, codice: "4.2", voce: "Financial Vocabulary (Italian Translation)" }
            ]
          }
        ]
      },
      {
        titolo: "Unit 6 · Get fit, stay fit",
        capitoli: [
          {
            titolo: "Chapter 5: THE CONDITIONALS",
            paragrafi: [
              { livello: 2, codice: "5.1", voce: "What's a conditional sentence?" },
              { livello: 2, codice: "5.2", voce: "Types of Conditionals (Zero, First, Second, Third)" },
              { livello: 2, codice: "5.3", voce: "Alternatives to \"IF\" (Conjunctions)" },
              { livello: 2, codice: "5.4", voce: "Expressing Wishes & Regrets: I wish / If only" },
              { livello: 2, codice: "5.5", voce: "Useful Linkers (Discourse Markers)" }
            ]
          },
          {
            titolo: "Chapter 6: VOCABULARY & READING",
            paragrafi: [
              { livello: 2, codice: "6.1", voce: "Health Vocabulary (Italian Translation)" },
              { livello: 2, codice: "6.2", voce: "Health and Medicine in a Dystopian Future" }
            ]
          }
        ]
      }
    ],
    url: "https://docs.google.com/document/d/18GfET22lenXnAqbh-ifSHDrGZD8mCBxfeCHlbEUrl5Y/edit?tab=t.uulxpaoms5oz#heading=h.bvev78lgnsfm"
  },
  {
    id: "scienze-motorie",
    codice: "2.5",
    materia: "Scienze Motorie",
    titolo: "§ Dispensa Parziale Trimestre Scienze Motorie",
    area: "Altre materie",
    accentBg: "#EAE3F4",
    accentInk: "#523F73",
    dot: "#7E6CA3",
    condiviso: true,
    sintesi: "In questa dispensa del trimestre (ITE G. Salvemini) vengono affrontati i seguenti argomenti: i sistemi energetici (funzionamento e risintesi dell'ATP, i tre metabolismi energetici, deficit e debito di ossigeno); la resistenza (sintomi della fatica, tipologie e metodi di allenamento); la forza muscolare (i tre aspetti della forza, fisiologia della contrazione, reclutamento delle fibre e parametri di allenamento); esempi pratici di schede e circuiti (circuito a corpo libero Full Body e circuito Forza-Resistenza in palestra).",
    moduli: [
      {
        titolo: "Modulo 1 · Energia Muscolare",
        capitoli: [
          {
            titolo: "Capitolo 1: I SISTEMI ENERGETICI",
            paragrafi: [
              { livello: 2, codice: "1.1", voce: "Come funziona l'ATP e la sua risintesi" },
              { livello: 2, codice: "1.2", voce: "I tre metabolismi energetici" },
              { livello: 2, codice: "1.3", voce: "Il deficit e il debito di ossigeno" }
            ]
          },
          {
            titolo: "Capitolo 2: LA RESISTENZA",
            paragrafi: [
              { livello: 2, codice: "2.1", voce: "Manifestazioni e sintomi della fatica" },
              { livello: 2, codice: "2.2", voce: "Le diverse tipologie di resistenza" },
              { livello: 2, codice: "2.3", voce: "I metodi di allenamento della resistenza" }
            ]
          },
          {
            titolo: "Capitolo 3: LA FORZA",
            paragrafi: [
              { livello: 2, codice: "3.1", voce: "I tre aspetti della forza muscolare" },
              { livello: 2, codice: "3.2", voce: "Fisiologia della contrazione e reclutamento delle fibre" },
              { livello: 2, codice: "3.3", voce: "Parametri per l'allenamento della forza" }
            ]
          },
          {
            titolo: "Capitolo 4: SCHEDE E CIRCUITI",
            paragrafi: [
              { livello: 2, codice: "4.1", voce: "Circuito a Corpo Libero (Full Body)" },
              { livello: 2, codice: "4.2", voce: "Circuito Forza-Resistenza in Palestra" }
            ]
          }
        ]
      }
    ],
    url: "https://docs.google.com/document/d/1f90oyNjVRw7clvasyxYkMPGBsPbr65ee0ZLSeqwl4e0/edit?tab=t.ycm6kslo2dyj#heading=h.bvev78lgnsfm"
  }
];
