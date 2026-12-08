// Jelovnik Restorana Agape.
// Izvor: zvanicni profil restorana na Trcko.rs (restaurant=78), preuzeto 30.11.2026.
// Cene su u RSD. Pre objave na sopstvenom domenu potvrditi sa vlasnikom.

export interface Jelo {
  id: string;
  kategorija: string;
  naziv: string;
  opis: string;
  cena: number;
  posno: boolean;
  /** Putanja do originalne fotografije ili optimizovanog atlasa ilustracija. */
  slika: string;
  /** Polje 0–8 u atlasu 3 × 3; izostavljeno za originalne fotografije. */
}

export const JELOVNIK_KATEGORIJE: string[] = [
  "Dnevni meni",
  "Kuvana jela",
  "Za društvo",
  "Doručak",
  "Hladna predjela",
  "Topla predjela",
  "Čorbe",
  "Tradicionalna jela",
  "Jela po porudžbini",
  "Jela sa roštilja",
  "Riba",
  "Salate",
  "Palačinke",
  "Hleb"
];

export const JELOVNIK: Jelo[] = [
  {
    "id": "dnevni-meni--cevapi",
    "kategorija": "Dnevni meni",
    "naziv": "Ćevapi",
    "opis": "Prilog krompir, salata, hleb",
    "cena": 590,
    "posno": false,
    "slika": "/assets/jela/dnevni-meni--cevapi.jpg"
  },
  {
    "id": "dnevni-meni--snicla",
    "kategorija": "Dnevni meni",
    "naziv": "Šnicla",
    "opis": "Prilog krompir, salata, hleb",
    "cena": 590,
    "posno": false,
    "slika": "/assets/jela/dnevni-meni--snicla.jpg"
  },
  {
    "id": "dnevni-meni--pileci-file",
    "kategorija": "Dnevni meni",
    "naziv": "Pileći file",
    "opis": "Prilog krompir, salata, hleb",
    "cena": 590,
    "posno": false,
    "slika": "/assets/jela/dnevni-meni--pileci-file.jpg"
  },
  {
    "id": "dnevni-meni--bela-vesalica",
    "kategorija": "Dnevni meni",
    "naziv": "Bela vešalica",
    "opis": "",
    "cena": 590,
    "posno": false,
    "slika": "/assets/jela/dnevni-meni--bela-vesalica.jpg"
  },
  {
    "id": "dnevni-meni--kobasica",
    "kategorija": "Dnevni meni",
    "naziv": "Kobasica",
    "opis": "",
    "cena": 590,
    "posno": false,
    "slika": "/assets/jela/dnevni-meni--kobasica.jpg"
  },
  {
    "id": "dnevni-meni--pohovani-pileci-stapici",
    "kategorija": "Dnevni meni",
    "naziv": "Pohovani pileći štapići",
    "opis": "Prilog krompir, salata, hleb",
    "cena": 590,
    "posno": false,
    "slika": "/assets/jela/dnevni-meni--pohovani-pileci-stapici.jpg"
  },
  {
    "id": "dnevni-meni--piletina-u-pecurka-sosu",
    "kategorija": "Dnevni meni",
    "naziv": "Piletina u pečurka sosu",
    "opis": "Prilog krompir, salata, hleb",
    "cena": 590,
    "posno": false,
    "slika": "/assets/jela/dnevni-meni--piletina-u-pecurka-sosu.jpg"
  },
  {
    "id": "dnevni-meni--pilece-rolnice-sa-slaninom",
    "kategorija": "Dnevni meni",
    "naziv": "Pileće rolnice sa slaninom",
    "opis": "Prilog krompir, salata, hleb",
    "cena": 590,
    "posno": false,
    "slika": "/assets/jela/dnevni-meni--pilece-rolnice-sa-slaninom.jpg"
  },
  {
    "id": "dnevni-meni--pljeskavica",
    "kategorija": "Dnevni meni",
    "naziv": "Pljeskavica",
    "opis": "",
    "cena": 590,
    "posno": false,
    "slika": "/assets/jela/dnevni-meni--pljeskavica.jpg"
  },
  {
    "id": "dnevni-meni--becka-snicla",
    "kategorija": "Dnevni meni",
    "naziv": "Bečka šnicla",
    "opis": "",
    "cena": 590,
    "posno": false,
    "slika": "/assets/jela/dnevni-meni--becka-snicla.jpg"
  },
  {
    "id": "dnevni-meni--pohovani-kackavalj",
    "kategorija": "Dnevni meni",
    "naziv": "Pohovani kačkavalj",
    "opis": "",
    "cena": 490,
    "posno": false,
    "slika": "/assets/jela/dnevni-meni--pohovani-kackavalj.jpg"
  },
  {
    "id": "dnevni-meni--oslic-sa-krompir-salatom",
    "kategorija": "Dnevni meni",
    "naziv": "Oslić sa krompir salatom",
    "opis": "",
    "cena": 590,
    "posno": true,
    "slika": "/assets/jela/dnevni-meni--oslic-sa-krompir-salatom.jpg"
  },
  {
    "id": "kuvana-jela--svinjski-gulas",
    "kategorija": "Kuvana jela",
    "naziv": "Svinjski gulaš",
    "opis": "Prilog krompir, salata, hleb",
    "cena": 590,
    "posno": false,
    "slika": "/assets/jela/kuvana-jela--svinjski-gulas.jpg"
  },
  {
    "id": "kuvana-jela--prebranac-sa-kobasicom",
    "kategorija": "Kuvana jela",
    "naziv": "Prebranac sa kobasicom",
    "opis": "Prilog krompir, salata, hleb",
    "cena": 490,
    "posno": false,
    "slika": "/assets/jela/kuvana-jela--prebranac-sa-kobasicom.jpg"
  },
  {
    "id": "kuvana-jela--pasulj-sa-slaninom",
    "kategorija": "Kuvana jela",
    "naziv": "Pasulj sa slaninom",
    "opis": "Prilog krompir, salata, hleb",
    "cena": 490,
    "posno": false,
    "slika": "/assets/jela/kuvana-jela--pasulj-sa-slaninom.jpg"
  },
  {
    "id": "kuvana-jela--skembici-u-saftu",
    "kategorija": "Kuvana jela",
    "naziv": "Škembići u saftu",
    "opis": "Prilog krompir, salata, hleb",
    "cena": 700,
    "posno": false,
    "slika": "/assets/jela/kuvana-jela--skembici-u-saftu.jpg"
  },
  {
    "id": "kuvana-jela--grasak-sa-piletinom",
    "kategorija": "Kuvana jela",
    "naziv": "Grašak sa piletinom",
    "opis": "Prilog krompir, salata, hleb",
    "cena": 490,
    "posno": false,
    "slika": "/assets/jela/kuvana-jela--grasak-sa-piletinom.jpg"
  },
  {
    "id": "kuvana-jela--boranija-sa-piletinom",
    "kategorija": "Kuvana jela",
    "naziv": "Boranija sa piletinom",
    "opis": "Salata, hleb",
    "cena": 490,
    "posno": false,
    "slika": "/assets/jela/kuvana-jela--boranija-sa-piletinom.jpg"
  },
  {
    "id": "za-drustvo--rostilj",
    "kategorija": "Za društvo",
    "naziv": "Roštilj",
    "opis": "Šnicla, vešalica, kobasica, ćevapi, pileće belo sa krompirom",
    "cena": 1300,
    "posno": false,
    "slika": "/assets/jela/za-drustvo--rostilj.jpg"
  },
  {
    "id": "dorucak--przenice",
    "kategorija": "Doručak",
    "naziv": "Prženice",
    "opis": "",
    "cena": 380,
    "posno": false,
    "slika": "/assets/jela/dorucak--przenice.jpg"
  },
  {
    "id": "dorucak--virsle-kuvana-jaja-sir",
    "kategorija": "Doručak",
    "naziv": "Viršle, kuvana jaja, sir",
    "opis": "",
    "cena": 380,
    "posno": false,
    "slika": "/assets/jela/dorucak--virsle-kuvana-jaja-sir.jpg"
  },
  {
    "id": "dorucak--kobasica-hrenovka-sa-kuvanim-jajima",
    "kategorija": "Doručak",
    "naziv": "Kobasica (hrenovka) sa kuvanim jajima",
    "opis": "",
    "cena": 450,
    "posno": false,
    "slika": "/assets/jela/dorucak--kobasica-hrenovka-sa-kuvanim-jajima.jpg"
  },
  {
    "id": "dorucak--sendvic-przenice",
    "kategorija": "Doručak",
    "naziv": "Sendvič prženice",
    "opis": "Šunka, kačkavalj, pavlaka",
    "cena": 380,
    "posno": false,
    "slika": "/assets/jela/dorucak--sendvic-przenice.jpg"
  },
  {
    "id": "dorucak--omlet-pecenica",
    "kategorija": "Doručak",
    "naziv": "Omlet pečenica",
    "opis": "",
    "cena": 380,
    "posno": false,
    "slika": "/assets/jela/dorucak--omlet-pecenica.jpg"
  },
  {
    "id": "dorucak--omlet-sir",
    "kategorija": "Doručak",
    "naziv": "Omlet sir",
    "opis": "",
    "cena": 380,
    "posno": false,
    "slika": "/assets/jela/dorucak--omlet-sir.jpg"
  },
  {
    "id": "dorucak--omlet-sunka",
    "kategorija": "Doručak",
    "naziv": "Omlet šunka",
    "opis": "",
    "cena": 380,
    "posno": false,
    "slika": "/assets/jela/dorucak--omlet-sunka.jpg"
  },
  {
    "id": "dorucak--omlet-pecurke",
    "kategorija": "Doručak",
    "naziv": "Omlet pečurke",
    "opis": "",
    "cena": 380,
    "posno": false,
    "slika": "/assets/jela/dorucak--omlet-pecurke.jpg"
  },
  {
    "id": "hladna-predjela--agape-meze-za-2-osobe",
    "kategorija": "Hladna predjela",
    "naziv": "Agape meze za 2 osobe",
    "opis": "",
    "cena": 1600,
    "posno": false,
    "slika": "/assets/jela/hladna-predjela--agape-meze-za-2-osobe.jpg"
  },
  {
    "id": "hladna-predjela--kajmak",
    "kategorija": "Hladna predjela",
    "naziv": "Kajmak",
    "opis": "150 g",
    "cena": 380,
    "posno": false,
    "slika": "/assets/jela/hladna-predjela--kajmak.jpg"
  },
  {
    "id": "hladna-predjela--domaci-sir",
    "kategorija": "Hladna predjela",
    "naziv": "Domaći sir",
    "opis": "200 g",
    "cena": 300,
    "posno": false,
    "slika": "/assets/jela/hladna-predjela--domaci-sir.jpg"
  },
  {
    "id": "topla-predjela--pohovani-kackavalj",
    "kategorija": "Topla predjela",
    "naziv": "Pohovani kačkavalj",
    "opis": "",
    "cena": 600,
    "posno": false,
    "slika": "/assets/jela/topla-predjela--pohovani-kackavalj.jpg"
  },
  {
    "id": "topla-predjela--grilovane-pecurke",
    "kategorija": "Topla predjela",
    "naziv": "Grilovane pečurke",
    "opis": "",
    "cena": 600,
    "posno": true,
    "slika": "/assets/jela/topla-predjela--grilovane-pecurke.jpg"
  },
  {
    "id": "corbe--juneca-corba",
    "kategorija": "Čorbe",
    "naziv": "Juneća čorba",
    "opis": "",
    "cena": 390,
    "posno": false,
    "slika": "/assets/jela/corbe--juneca-corba.jpg"
  },
  {
    "id": "tradicionalna-jela--skembici-u-saftu",
    "kategorija": "Tradicionalna jela",
    "naziv": "Škembići u saftu",
    "opis": "",
    "cena": 700,
    "posno": false,
    "slika": "/assets/jela/tradicionalna-jela--skembici-u-saftu.jpg"
  },
  {
    "id": "jela-po-porudzbini--svinjski-file-u-sosu",
    "kategorija": "Jela po porudžbini",
    "naziv": "Svinjski file u sosu",
    "opis": "",
    "cena": 1350,
    "posno": false,
    "slika": "/assets/jela/jela-po-porudzbini--svinjski-file-u-sosu.jpg"
  },
  {
    "id": "jela-po-porudzbini--medaljoni-od-svinjskog-filea-sa-kajmakom-i-prsutom",
    "kategorija": "Jela po porudžbini",
    "naziv": "Medaljoni od svinjskog filea sa kajmakom i pršutom",
    "opis": "",
    "cena": 1550,
    "posno": false,
    "slika": "/assets/jela/jela-po-porudzbini--medaljoni-od-svinjskog-filea-sa-kajmakom-i-prsutom.jpg"
  },
  {
    "id": "jela-po-porudzbini--becka-snicla",
    "kategorija": "Jela po porudžbini",
    "naziv": "Bečka šnicla",
    "opis": "",
    "cena": 850,
    "posno": false,
    "slika": "/assets/jela/jela-po-porudzbini--becka-snicla.jpg"
  },
  {
    "id": "jela-po-porudzbini--karadjordjeva-snicla",
    "kategorija": "Jela po porudžbini",
    "naziv": "Karađorđeva šnicla",
    "opis": "",
    "cena": 1200,
    "posno": false,
    "slika": "/assets/jela/jela-po-porudzbini--karadjordjeva-snicla.jpg"
  },
  {
    "id": "jela-po-porudzbini--agape-piletina-za-2-osobe",
    "kategorija": "Jela po porudžbini",
    "naziv": "Agape piletina za 2 osobe",
    "opis": "Slatko ljuti sos i tartar sos",
    "cena": 1550,
    "posno": false,
    "slika": "/assets/jela/jela-po-porudzbini--agape-piletina-za-2-osobe.jpg"
  },
  {
    "id": "jela-po-porudzbini--snicla-na-povrcu-sa-grill-sirom",
    "kategorija": "Jela po porudžbini",
    "naziv": "Šnicla na povrću sa grill sirom",
    "opis": "",
    "cena": 850,
    "posno": false,
    "slika": "/assets/jela/jela-po-porudzbini--snicla-na-povrcu-sa-grill-sirom.jpg"
  },
  {
    "id": "jela-po-porudzbini--dimsi-piletina",
    "kategorija": "Jela po porudžbini",
    "naziv": "Dimsi piletina",
    "opis": "",
    "cena": 900,
    "posno": false,
    "slika": "/assets/jela/jela-po-porudzbini--dimsi-piletina.jpg"
  },
  {
    "id": "jela-po-porudzbini--pileci-file-u-gorgonzola-sosu",
    "kategorija": "Jela po porudžbini",
    "naziv": "Pileći file u gorgonzola sosu",
    "opis": "",
    "cena": 900,
    "posno": false,
    "slika": "/assets/jela/jela-po-porudzbini--pileci-file-u-gorgonzola-sosu.jpg"
  },
  {
    "id": "jela-po-porudzbini--pileci-file-u-kari-sosu",
    "kategorija": "Jela po porudžbini",
    "naziv": "Pileći file u kari sosu",
    "opis": "",
    "cena": 900,
    "posno": false,
    "slika": "/assets/jela/jela-po-porudzbini--pileci-file-u-kari-sosu.jpg"
  },
  {
    "id": "jela-po-porudzbini--pileci-file-u-ananas-sosu",
    "kategorija": "Jela po porudžbini",
    "naziv": "Pileći file u ananas sosu",
    "opis": "",
    "cena": 900,
    "posno": false,
    "slika": "/assets/jela/jela-po-porudzbini--pileci-file-u-ananas-sosu.jpg"
  },
  {
    "id": "jela-sa-rostilja--cevapi",
    "kategorija": "Jela sa roštilja",
    "naziv": "Ćevapi",
    "opis": "",
    "cena": 880,
    "posno": false,
    "slika": "/assets/jela/jela-sa-rostilja--cevapi.jpg"
  },
  {
    "id": "jela-sa-rostilja--pljeskavica",
    "kategorija": "Jela sa roštilja",
    "naziv": "Pljeskavica",
    "opis": "",
    "cena": 880,
    "posno": false,
    "slika": "/assets/jela/jela-sa-rostilja--pljeskavica.jpg"
  },
  {
    "id": "jela-sa-rostilja--punjena-pljeskavica",
    "kategorija": "Jela sa roštilja",
    "naziv": "Punjena pljeskavica",
    "opis": "",
    "cena": 980,
    "posno": false,
    "slika": "/assets/jela/jela-sa-rostilja--punjena-pljeskavica.jpg"
  },
  {
    "id": "jela-sa-rostilja--leskovacki-ustipci",
    "kategorija": "Jela sa roštilja",
    "naziv": "Leskovački uštipci",
    "opis": "",
    "cena": 980,
    "posno": false,
    "slika": "/assets/jela/jela-sa-rostilja--leskovacki-ustipci.jpg"
  },
  {
    "id": "jela-sa-rostilja--zapeceni-cevapi",
    "kategorija": "Jela sa roštilja",
    "naziv": "Zapečeni ćevapi",
    "opis": "Paprika, kajmak, beli luk",
    "cena": 1050,
    "posno": false,
    "slika": "/assets/jela/jela-sa-rostilja--zapeceni-cevapi.jpg"
  },
  {
    "id": "jela-sa-rostilja--poludimljena-rostilj-kobasica",
    "kategorija": "Jela sa roštilja",
    "naziv": "Poludimljena roštilj kobasica",
    "opis": "",
    "cena": 880,
    "posno": false,
    "slika": "/assets/jela/jela-sa-rostilja--poludimljena-rostilj-kobasica.jpg"
  },
  {
    "id": "jela-sa-rostilja--pileci-file-na-zaru",
    "kategorija": "Jela sa roštilja",
    "naziv": "Pileći file na žaru",
    "opis": "",
    "cena": 850,
    "posno": false,
    "slika": "/assets/jela/jela-sa-rostilja--pileci-file-na-zaru.jpg"
  },
  {
    "id": "jela-sa-rostilja--punjeni-pileci-file",
    "kategorija": "Jela sa roštilja",
    "naziv": "Punjeni pileći file",
    "opis": "",
    "cena": 980,
    "posno": false,
    "slika": "/assets/jela/jela-sa-rostilja--punjeni-pileci-file.jpg"
  },
  {
    "id": "jela-sa-rostilja--rolovana-punjena-piletina-u-slanini",
    "kategorija": "Jela sa roštilja",
    "naziv": "Rolovana punjena piletina u slanini",
    "opis": "",
    "cena": 1050,
    "posno": false,
    "slika": "/assets/jela/jela-sa-rostilja--rolovana-punjena-piletina-u-slanini.jpg"
  },
  {
    "id": "jela-sa-rostilja--vesalica",
    "kategorija": "Jela sa roštilja",
    "naziv": "Vešalica",
    "opis": "",
    "cena": 1100,
    "posno": false,
    "slika": "/assets/jela/jela-sa-rostilja--vesalica.jpg"
  },
  {
    "id": "jela-sa-rostilja--agape-rostilj-za-2-osobe",
    "kategorija": "Jela sa roštilja",
    "naziv": "Agape roštilj za 2 osobe",
    "opis": "",
    "cena": 1600,
    "posno": false,
    "slika": "/assets/jela/jela-sa-rostilja--agape-rostilj-za-2-osobe.jpg"
  },
  {
    "id": "riba--pastrmka",
    "kategorija": "Riba",
    "naziv": "Pastrmka",
    "opis": "Krompir salata",
    "cena": 1000,
    "posno": true,
    "slika": "/assets/jela/riba--pastrmka.jpg"
  },
  {
    "id": "riba--panirani-oslic",
    "kategorija": "Riba",
    "naziv": "Panirani oslić",
    "opis": "350 g",
    "cena": 850,
    "posno": true,
    "slika": "/assets/jela/riba--panirani-oslic.jpg"
  },
  {
    "id": "riba--girice",
    "kategorija": "Riba",
    "naziv": "Girice",
    "opis": "1 kg",
    "cena": 1000,
    "posno": true,
    "slika": "/assets/jela/riba--girice.jpg"
  },
  {
    "id": "salate--moravska-salata",
    "kategorija": "Salate",
    "naziv": "Moravska salata",
    "opis": "Paradajz, paprika, beli luk, domaći sir",
    "cena": 350,
    "posno": false,
    "slika": "/assets/jela/salate--moravska-salata.jpg"
  },
  {
    "id": "salate--grcka",
    "kategorija": "Salate",
    "naziv": "Grčka",
    "opis": "",
    "cena": 350,
    "posno": false,
    "slika": "/assets/jela/salate--grcka.jpg"
  },
  {
    "id": "salate--sopska",
    "kategorija": "Salate",
    "naziv": "Šopska",
    "opis": "",
    "cena": 350,
    "posno": false,
    "slika": "/assets/jela/salate--sopska.jpg"
  },
  {
    "id": "salate--srpska",
    "kategorija": "Salate",
    "naziv": "Srpska",
    "opis": "",
    "cena": 300,
    "posno": false,
    "slika": "/assets/jela/salate--srpska.jpg"
  },
  {
    "id": "salate--krastavac",
    "kategorija": "Salate",
    "naziv": "Krastavac",
    "opis": "",
    "cena": 350,
    "posno": false,
    "slika": "/assets/jela/salate--krastavac.jpg"
  },
  {
    "id": "salate--tarator",
    "kategorija": "Salate",
    "naziv": "Tarator",
    "opis": "Krastavac, beli luk, pavlaka",
    "cena": 300,
    "posno": false,
    "slika": "/assets/jela/salate--tarator.jpg"
  },
  {
    "id": "salate--pecena-paprika",
    "kategorija": "Salate",
    "naziv": "Pečena paprika",
    "opis": "Krastavac, beli luk, pavlaka",
    "cena": 350,
    "posno": false,
    "slika": "/assets/jela/salate--pecena-paprika.jpg"
  },
  {
    "id": "salate--ljuta-lucena-paprika",
    "kategorija": "Salate",
    "naziv": "Ljuta lučena paprika",
    "opis": "komad",
    "cena": 100,
    "posno": false,
    "slika": "/assets/jela/salate--ljuta-lucena-paprika.jpg"
  },
  {
    "id": "salate--kiseli-kupus",
    "kategorija": "Salate",
    "naziv": "Kiseli kupus",
    "opis": "",
    "cena": 350,
    "posno": false,
    "slika": "/assets/jela/salate--kiseli-kupus.jpg"
  },
  {
    "id": "salate--paradajz",
    "kategorija": "Salate",
    "naziv": "Paradajz",
    "opis": "",
    "cena": 350,
    "posno": false,
    "slika": "/assets/jela/salate--paradajz.jpg"
  },
  {
    "id": "palacinke--palacinka-sa-dzemom",
    "kategorija": "Palačinke",
    "naziv": "Palačinka sa džemom",
    "opis": "",
    "cena": 350,
    "posno": false,
    "slika": "/assets/jela/palacinke--palacinka-sa-dzemom.jpg"
  },
  {
    "id": "palacinke--palacinka-sa-medom",
    "kategorija": "Palačinke",
    "naziv": "Palačinka sa medom",
    "opis": "",
    "cena": 350,
    "posno": false,
    "slika": "/assets/jela/palacinke--palacinka-sa-medom.jpg"
  },
  {
    "id": "palacinke--palacinka-sa-kremom-i-plazmom",
    "kategorija": "Palačinke",
    "naziv": "Palačinka sa kremom i plazmom",
    "opis": "",
    "cena": 350,
    "posno": false,
    "slika": "/assets/jela/palacinke--palacinka-sa-kremom-i-plazmom.jpg"
  },
  {
    "id": "hleb--lepinja",
    "kategorija": "Hleb",
    "naziv": "Lepinja",
    "opis": "",
    "cena": 70,
    "posno": false,
    "slika": "/assets/jela/hleb--lepinja.jpg"
  }
];

export function formatirajCenu(cena: number): string {
  return cena.toLocaleString('sr-RS') + ' RSD';
}
