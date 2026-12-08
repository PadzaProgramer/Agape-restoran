export type RoutePath =
  | '/'
  | '/jelovnik'
  | '/ketering-mladenovac'
  | '/proslave'
  | '/slatki-sto'
  | '/hvala';

export type GalleryCategory =
  | 'Sve'
  | 'Rođendani'
  | 'Krštenja'
  | 'Svadbe'
  | 'Slave'
  | 'Poslovno'
  | 'Slatki sto'
  | 'Kuhinja i jela';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: Exclude<GalleryCategory, 'Sve'>;
  serviceTag: 'ketering' | 'proslave' | 'slatki-sto';
  objectPosition?: string;
}

export interface InquirySubmission {
  ime: string;
  telefon: string;
  imejl: string;
  tipDogadjaja: string;
  gde: string;
  datum: string;
  brojGostiju: string;
  poruka: string;
  poslatoU: string;
  /** true samo ako je upit stvarno prosledjen na endpoint; inace gost dobija uputstvo da posalje Viberom ili pozove. */
  dostavljeno: boolean;
}

export const IMAGES = {
  hero: asset('/assets/aistudio/818062351_18456774568184321_8629934179838446148_n_db75bd12.jpg'),
  ketering: asset('/assets/aistudio/774156994_18449488015184321_9009702741100897040_n_cca268f2.jpg'),
  proslave: asset('/assets/aistudio/512707278_30047979494849271_8725626130502000091_n_5030343d.jpg'),
  salaStolovi: asset('/assets/aistudio/511306816_30047979628182591_6459582521019624486_n_6a8c1ee6.jpg'),
  salaZid: asset('/assets/aistudio/513112028_30047979478182606_2075460523476145170_n_dd985e3c.jpg'),
  basta: asset('/assets/aistudio/749514275_18444702580184321_2981488857797131006_n_9c000351.jpg'),
  slatkiSto: asset('/assets/aistudio/770354370_18449027470184321_368104901830599935_n_77e49d72.jpg'),
  // Fotografija posne slavske trpeze sa zvanicnog Instagram profila restorana.
  posnaTrpeza: asset('/assets/posna-slavska-trpeza.jpg'),
  ekipaBw: asset('/assets/aistudio/818583866_18457491994184321_7148265844482349177_n_c1224e66.jpg'),
} as const;

export const CONTACT = {
  brandName: 'Restoran Agape',
  address: 'Kosmajska 21, 11400 Mladenovac',
  streetAddress: 'Kosmajska 21',
  postalCode: '11400',
  city: 'Mladenovac',
  phoneRestaurant: '060 091 1172',
  phoneRestaurantHref: 'tel:+381600911172',
  phoneRestaurantViber: '381600911172',
  phoneCatering: '064 910 0558',
  phoneCateringHref: 'tel:+381649100558',
  phoneCateringViber: '381649100558',
  hours: 'Svakog dana 08:00–22:00',
  facebookUrl: 'https://www.facebook.com/restoranagapemladenovac',
  instagramUrl: 'https://www.instagram.com/restoranagape/',
  instagramHandle: '@restoranagape',
  // Profil Restorana Agape na Trcku, ne pocetna strana servisa.
  trckoUrl: 'https://trcko.rs/meni?restaurant=78',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Restoran+Agape+Kosmajska+21+Mladenovac',
  mapsEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=20.6870%2C44.4320%2C20.7045%2C44.4410&layer=mapnik&marker=44.4364%2C20.6956',
} as const;

export const SERVICE_CARDS: Array<{
  title: string;
  description: string;
  href: RoutePath;
  linkLabel: string;
  image: string;
  alt: string;
  objectPosition?: string;
}> = [
  {
    title: 'Ketering kod vas',
    description:
      'Dolazimo na vašu adresu sa kompletnom trpezom, postavkom i posluženjem. Rođendani, krštenja, slave, poslovna okupljanja.',
    href: '/ketering-mladenovac',
    linkLabel: 'Pogledajte ketering pakete',
    image: IMAGES.ketering,
    alt: 'Kompletna ketering postavka Restorana Agape sa tanjirima, priborom, drvenim stalcima, kanapeima, mini burgerima i toplim posudama',
    objectPosition: 'center 70%',
  },
  {
    title: 'Proslave u restoranu',
    description:
      'Sala i bašta u Mladenovcu, sa svim što ide uz događaj. Vi dolazite, mi smo već sve postavili.',
    href: '/proslave',
    linkLabel: 'Pogledajte salu i baštu',
    image: IMAGES.proslave,
    alt: 'Svečana sala Restorana Agape u Mladenovcu sa belim stolnjacima, šampanj mašnama na stolicama i znakom Agape na zidu',
    objectPosition: 'center center',
  },
  {
    title: 'Slatki sto',
    description:
      'Kolači, desert čašice, voće i dekoracija složeni u sto koji gosti fotografišu pre nego što ga dotaknu.',
    href: '/slatki-sto',
    linkLabel: 'Pogledajte slatki sto',
    image: IMAGES.slatkiSto,
    alt: 'Desert čašice sa Agape pečatom — tiramisu i čizkejk sa malinom uz sveće na slatkom stolu',
    objectPosition: 'center 65%',
  },
];

export const COLLABORATION_STEPS = [
  {
    number: '01',
    title: 'Javite se',
    description: 'Pozovite ili pošaljite upit sa datumom i brojem gostiju.',
    icon: 'phone' as const,
  },
  {
    number: '02',
    title: 'Dogovor i ponuda',
    description: 'Predlažemo trpezu i šaljemo cenu u roku od 24 sata.',
    icon: 'clipboard' as const,
  },
  {
    number: '03',
    title: 'Dan događaja',
    description: 'Dolazimo ranije, postavljamo stolove i dekorišemo prostor.',
    icon: 'sparkles' as const,
  },
  {
    number: '04',
    title: 'Vi slavite',
    description: 'Mi brinemo o posluženju tokom događaja i raspremamo na kraju.',
    icon: 'heart' as const,
  },
];

export const INCLUDED_ITEMS = [
  {
    title: 'Hrana i piće',
    description: 'Slani zalogaji, topla trpeza, salate, hleb i izbor pića po dogovoru.',
    icon: 'utensils' as const,
  },
  {
    title: 'Postavka i stolnjaci',
    description: 'Laneni stolnjaci, nadstolnjaci i skladan raspored svakog stola.',
    icon: 'layers' as const,
  },
  {
    title: 'Cvetna dekoracija',
    description: 'Prirodno cveće, zelenilo i detalji prilagođeni bojama vaše proslave.',
    icon: 'flower' as const,
  },
  {
    title: 'Posluženje i osoblje',
    description: 'Iskusan tim koji diskretno poslužuje goste od početka do kraja.',
    icon: 'users' as const,
  },
  {
    title: 'Posuđe i pribor',
    description: 'Kompletan inventar — tanjiri, čaše, pribor, stalci i daske za posluženje.',
    icon: 'wine' as const,
  },
  {
    title: 'Raspremanje',
    description: 'Posle proslave sve sklanjamo i ostavljamo prostor uredan.',
    icon: 'check' as const,
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Sve',
  'Rođendani',
  'Krštenja',
  'Svadbe',
  'Slave',
  'Poslovno',
  'Slatki sto',
  'Kuhinja i jela',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-sala-01',
    src: asset('/assets/aistudio/512707278_30047979494849271_8725626130502000091_n_5030343d.jpg'),
    alt: 'Svečana sala Restorana Agape u Mladenovcu sa belim stolnjacima, šampanj mašnama na stolicama i znakom Agape na zidu',
    caption: 'Svečana sala Restorana Agape sa belim stolnjacima i šampanj mašnama',
    category: 'Svadbe',
    serviceTag: 'proslave',
    objectPosition: 'center center',
  },
  {
    id: 'g-01',
    src: asset('/assets/aistudio/774156994_18449488015184321_9009702741100897040_n_cca268f2.jpg'),
    alt: 'Kompletna ketering postavka kraj prozora sa tanjirima, Agape salvetama, drvenim stalcima, kanapeima, mini burgerima i toplim posudama',
    caption: 'Kompletna ketering postavka sa tanjirima, priborom, kanapeima i toplim posudama',
    category: 'Krštenja',
    serviceTag: 'ketering',
    objectPosition: 'center 70%',
  },
  {
    id: 'g-24',
    src: asset('/assets/aistudio/791889154_18457488508184321_7130604765142638398_n_c8e4be6e.jpg'),
    alt: 'Spratna Agape ketering postavka na ugraviranim drvenim stalcima sa kroasanima, kanapeima sa lososom, suhomesnatim, selekcijom sireva i toplom posudom',
    caption: 'Spratna Agape ketering postavka — kroasani, losos kanapei, pršuta i selekcija sireva',
    category: 'Krštenja',
    serviceTag: 'ketering',
    objectPosition: 'center 48%',
  },
  {
    id: 'g-02',
    src: asset('/assets/aistudio/770354370_18449027470184321_368104901830599935_n_77e49d72.jpg'),
    alt: 'Desert čašice sa Agape pečatom — tiramisu i čizkejk sa malinom poređane na slatkom stolu uz sveće',
    caption: 'Desert čašice sa Agape pečatom — tiramisu i čizkejk sa malinom',
    category: 'Slatki sto',
    serviceTag: 'slatki-sto',
    objectPosition: 'center 65%',
  },
  {
    id: 'g-sala-02',
    src: asset('/assets/aistudio/511306816_30047979628182591_6459582521019624486_n_6a8c1ee6.jpg'),
    alt: 'Svetla sala Restorana Agape spremna za porodično slavlje sa belim navlakama, šampanj mašnama i osvetljenom vinskom policom',
    caption: 'Svetla sala za porodična slavlja — postavljeni stolovi i vinska polica',
    category: 'Krštenja',
    serviceTag: 'proslave',
    objectPosition: 'center center',
  },
  {
    id: 'g-03',
    src: asset('/assets/aistudio/818062351_18456774568184321_8629934179838446148_n_db75bd12.jpg'),
    alt: 'Prostrana sala sa izlazom na terasu i kompletno postavljen švedski sto na tri stola sa toplom trpezom i Agape ketering postavkom',
    caption: 'Sala i terasa spremne za proslavu — topla trpeza, slani zalogaji i posluženje',
    category: 'Svadbe',
    serviceTag: 'proslave',
    objectPosition: 'center 58%',
  },
  {
    id: 'g-sala-05',
    src: asset('/assets/aistudio/512794215_30047979594849261_5341783277798660178_n_e37c07a5.jpg'),
    alt: 'Domaće vanilice i sitni kolači sa šećerom u prahu na spratnom staklenom stalku uz svećnjake i voćnu postavku u sali Agape',
    caption: 'Domaće vanilice i sitni kolači na spratnom stalku u sali restorana',
    category: 'Slatki sto',
    serviceTag: 'slatki-sto',
    objectPosition: 'center 65%',
  },
  {
    id: 'g-04',
    src: asset('/assets/aistudio/749514275_18444702580184321_2981488857797131006_n_9c000351.jpg'),
    alt: 'Letnja postavka švedskog stola na otvorenom u zlatnom satu sa kapreze ražnjićima, maslinama, sirevima, brusketama i suhomesnatim',
    caption: 'Letnja postavka na otvorenom — kapreze ražnjići, bruskete, sirevi i pršuta',
    category: 'Svadbe',
    serviceTag: 'proslave',
    objectPosition: 'center 62%',
  },
  {
    id: 'g-sala-03',
    src: asset('/assets/aistudio/513112028_30047979478182606_2075460523476145170_n_dd985e3c.jpg'),
    alt: 'Zid sale sa logotipom Agape i porukom Ko veruje da nam je samo ljubav potrebna njegova trpeza je agape iznad postavljenog stola',
    caption: 'Prepoznatljiv zid sa Agape porukom iznad svečano postavljenog stola',
    category: 'Slave',
    serviceTag: 'proslave',
    objectPosition: 'center 35%',
  },
  {
    id: 'g-05',
    src: asset('/assets/aistudio/825320805_18458271898184321_7584090003194549727_n_f204a5b6.jpg'),
    alt: 'Bogata rođendanska postavka sa mini burgerima, kroasanima na ugraviranoj Agape ketering dasci, salatama i buketom hortenzija',
    caption: 'Mini burgeri, kroasani sa šunkom, salate i cvetni aranžman za rođendan',
    category: 'Rođendani',
    serviceTag: 'ketering',
    objectPosition: 'center 58%',
  },
  {
    id: 'g-sala-04',
    src: asset('/assets/aistudio/513042192_30047979614849259_5537301611849550736_n_3aa671ca.jpg'),
    alt: 'Svečano postavljen sto u sali Restorana Agape sa belim damast stolnjakom, salvetama, zlatnim vazama sa cvećem i vinskom policom',
    caption: 'Detalj postavke stola u sali — beli damast, sveže cveće i pribor',
    category: 'Poslovno',
    serviceTag: 'proslave',
    objectPosition: 'center 58%',
  },
  {
    id: 'g-sala-06',
    src: asset('/assets/aistudio/513145847_30047979604849260_7302649789702734176_n_9b3296a3.jpg'),
    alt: 'Spratna postavka svežeg voća sa ananasom, grožđem i voćnim ražnjićima uz srebrne svećnjake u sali Restorana Agape',
    caption: 'Svečani voćni i slatki kutak sa svećnjacima u sali Restorana Agape',
    category: 'Slatki sto',
    serviceTag: 'slatki-sto',
    objectPosition: 'center 55%',
  },
  {
    id: 'g-06',
    src: asset('/assets/aistudio/755332516_18445735132184321_8017173916933303460_n_b9f2d99f.jpg'),
    alt: 'Kanapei sa dimljenim lososom i pečenim bademom na crnim pločama i kapreze bruskete kraj prozora',
    caption: 'Kanapei sa dimljenim lososom i pečenim bademom — posna i slavska trpeza',
    category: 'Slave',
    serviceTag: 'ketering',
    objectPosition: 'center 68%',
  },
  {
    id: 'g-07',
    src: asset('/assets/aistudio/793244649_18457191958184321_5216045808241216743_n_3c205fe3.jpg'),
    alt: 'Proslava krštenja i prvog rođendana u sali sa plavo-bež balonskim lukom, tablom dobrodošlice i ketering stolom u prednjem planu',
    caption: 'Krštenje i prvi rođendan — dekoracija prostora i kompletna trpeza',
    category: 'Krštenja',
    serviceTag: 'proslave',
    objectPosition: 'center 52%',
  },
  {
    id: 'g-08',
    src: asset('/assets/aistudio/784540976_18451838821184321_1803186065189556375_n_dcbbcdf1.jpg'),
    alt: 'Poslovni ketering sto sa mesinganom vazom belog cveća, selekcijom sireva, kapreze i kanapeima sa lososom i Agape karticama',
    caption: 'Poslovni ketering — selekcija sireva, kapreze i kanapei sa lososom',
    category: 'Poslovno',
    serviceTag: 'ketering',
    objectPosition: 'center 62%',
  },
  {
    id: 'g-09',
    src: asset('/assets/aistudio/773183521_18449487244184321_7216364835585991445_n_acf5338b.jpg'),
    alt: 'Pojedinačno upakovani slatki paketići sa roze i plavim mašnama i Agape znakom na belom stolnjaku uz balone i pogled na baštu',
    caption: 'Upakovani slatki paketići za goste sa mašnama i Agape znakom',
    category: 'Slatki sto',
    serviceTag: 'slatki-sto',
    objectPosition: 'center 68%',
  },
  {
    id: 'g-10',
    src: asset('/assets/aistudio/762864320_18447726190184321_7382115857791037319_n_9a625044.jpg'),
    alt: 'Topla trpeza u profesionalnim grejačima sa roštiljem i krompirom uz uvijene tortilje, pitice i sveže salate',
    caption: 'Topla trpeza u grejačima — roštilj, prilozi, tortilje i domaće salate',
    category: 'Slave',
    serviceTag: 'ketering',
    objectPosition: 'center 55%',
  },
  {
    id: 'g-11',
    src: asset('/assets/aistudio/818854885_18457019806184321_3344240070409241135_n_ffa46d6f.jpg'),
    alt: 'Svečana postavka stola sa mesinganom vazom hortenzija, svećom, okruglom Agape daskom sa sirevima i maslinama i kanapeima na sprat',
    caption: 'Svečana postavka sa cvetnom dekoracijom, selekcijom sireva i kanapeima',
    category: 'Svadbe',
    serviceTag: 'proslave',
    objectPosition: 'center 56%',
  },
  {
    id: 'g-12',
    src: asset('/assets/aistudio/767244112_18449038354184321_7490526413293935647_n_e9382c3b.jpg'),
    alt: 'Okrugla Agape ketering daska sa selekcijom sireva, kajmakom i smokvama ispred tri nivoa selekcije suhomesnatog i cvetnog aranžmana',
    caption: 'Selekcija sireva sa kajmakom i smokvama uz tri nivoa suhomesnatog',
    category: 'Slave',
    serviceTag: 'ketering',
    objectPosition: 'center 62%',
  },
  {
    id: 'g-13',
    src: asset('/assets/aistudio/774512113_18449773129184321_6937759160967486046_n_b38b014c.jpg'),
    alt: 'Drvene gajbice Agape ketering sa pohovanom punjenom piletinom i tortiljama ispred stalaka sa suhomesnatim, sirevima i kanapeima',
    caption: 'Pohovana punjena piletina, tortilje i tri nivoa slanih zalogaja',
    category: 'Rođendani',
    serviceTag: 'ketering',
    objectPosition: 'center 62%',
  },
  {
    id: 'g-14',
    src: asset('/assets/aistudio/784517529_18451840234184321_7892797112271469439_n_7215ce45.jpg'),
    alt: 'Profesionalni grejač sa jelom piletina u sosu od pečuraka i označenom karticom na švedskom stolu',
    caption: 'Piletina u sosu od pečuraka — topla kuvana jela u profesionalnim grejačima',
    category: 'Poslovno',
    serviceTag: 'ketering',
    objectPosition: 'center 56%',
  },
  {
    id: 'g-15',
    src: asset('/assets/aistudio/653528766_18560957794021052_4174646824728181098_n_e69d9f60.jpg'),
    alt: 'Porodična proslava u bašti u sumrak sa svečanom tortom na stolu i prskalicama ispred ljuljaške u obliku srca',
    caption: 'Svečana torta i vatromet u bašti za nezaboravan trenutak proslave',
    category: 'Slatki sto',
    serviceTag: 'slatki-sto',
    objectPosition: 'center 42%',
  },
  {
    id: 'g-16',
    src: asset('/assets/aistudio/774514148_18449871862184321_8132046381339792453_n_95bac9b0.jpg'),
    alt: 'Drveni stalci sa karticama za selekciju suhomesnatog, kanapee sa lososom i bademom, frulice sa slaninom i kroasane sa mortadelom',
    caption: 'Označeni stalci — kroasani sa mortadelom, frulice sa slaninom i kanapei',
    category: 'Krštenja',
    serviceTag: 'ketering',
    objectPosition: 'center 58%',
  },
  {
    id: 'g-17',
    src: asset('/assets/aistudio/795068483_18454252111184321_5035600547468327040_n_90d1699d.jpg'),
    alt: 'Kućna ketering postavka sa složenim priborom, belim tanjirima, salvetama, kupus salatom, paradajzom, tortiljama i mini burgerima',
    caption: 'Ketering na vašoj adresi — kompletan pribor, tanjiri, salate i zalogaji',
    category: 'Slave',
    serviceTag: 'ketering',
    objectPosition: 'center 58%',
  },
  {
    id: 'g-18',
    src: asset('/assets/aistudio/806298829_18457022164184321_7682930977080419126_n_cd33931e.jpg'),
    alt: 'Detalj selekcije sireva sa čedarom u kokosu, bri sirom, mocarelom, marakujom, maslinama i svežim voćem',
    caption: 'Selekcija sireva sa marakujom, maslinama, bobicama i sezonskim voćem',
    category: 'Poslovno',
    serviceTag: 'ketering',
    objectPosition: 'center 55%',
  },
  {
    id: 'g-19',
    src: asset('/assets/aistudio/814714052_18457488106184321_3518842864344778498_n_f8da1fe4.jpg'),
    alt: 'Ketering sto uz upaljenu sveću sa hrskavim rolnicama, čili sosom, krem salatom u drvenoj činiji i pohovanim pilećim rolatima',
    caption: 'Hrskave rolnice, krem salata i pohovani pileći zalogaji uz sveće',
    category: 'Rođendani',
    serviceTag: 'ketering',
    objectPosition: 'center 58%',
  },
  {
    id: 'g-20',
    src: asset('/assets/aistudio/795945829_18454249504184321_3350140141189313548_n_01199bfb.jpg'),
    alt: 'Slani rolati sa borovnicama, hrskave rolnice sa čili sosom, frulice i kukuruz salata uz Agape ketering flajere',
    caption: 'Slani rolati, hrskave rolnice sa čili sosom, frulice i kukuruz salata',
    category: 'Slave',
    serviceTag: 'ketering',
    objectPosition: 'center 55%',
  },
  {
    id: 'g-21',
    src: asset('/assets/aistudio/749585695_18444713026184321_7819503455768955995_n_a96e750b.jpg'),
    alt: 'Dnevna postavka na terasi sa slanim rolatima ukrašenim ribizlama, hrskavim rolnicama, svežom grčkom salatom i pecivom',
    caption: 'Dnevna postavka na terasi — slani rolati, sveže salate i domaće pecivo',
    category: 'Svadbe',
    serviceTag: 'proslave',
    objectPosition: 'center 60%',
  },
  {
    id: 'g-22',
    src: asset('/assets/aistudio/818583866_18457491994184321_7148265844482349177_n_c1224e66.jpg'),
    alt: 'Crno-bela fotografija ekipe Restorana Agape dok pažljivo završava postavku drvenih stalaka sa hranom pred dolazak gostiju',
    caption: 'Ekipa Restorana Agape tokom završne postavke pre dolaska gostiju',
    category: 'Poslovno',
    serviceTag: 'proslave',
    objectPosition: 'center 28%',
  },
  {
    id: 'g-23',
    src: asset('/assets/aistudio/654201975_18561514480021052_2637157317365250689_n_1c11d641.jpg'),
    alt: 'Zadovoljna domaćica sa drvenim poslužavnikom punim frulica i peciva uz tortilje i salate pripremljene za kućnu proslavu',
    caption: 'Dostava i posluženje za kućne proslave — spremno pravo na sto',
    category: 'Rođendani',
    serviceTag: 'ketering',
    objectPosition: 'center 25%',
  },
  {
    id: 'g-25',
    src: asset('/assets/aistudio/640393420_18567850513019219_4196603771971444189_n_402c4c25.jpg'),
    alt: 'Posni slavski oval sa prženim giricama, ribljim štapićima, rižotom sa povrćem, posnim korpicama sa salatom i posnim rolatom',
    caption: 'Posna slavska trpeza — pržene girice, riblji štapići, rižoto, posne korpice i rolat',
    category: 'Slave',
    serviceTag: 'ketering',
    objectPosition: 'center center',
  },
  {
    id: 'g-26',
    src: asset('/assets/aistudio/641198925_18563920711016819_5601060031615670841_n_adc4b13f.jpg'),
    alt: 'Bogato slavsko predjelo — korpice sa ruskom salatom, slane kuglice sa sirom i lanom, šareni slani rolati i štapići sa makom i susamom',
    caption: 'Slavsko posluženje — korpice sa ruskom salatom, slane kuglice, rolati i štapići',
    category: 'Slave',
    serviceTag: 'ketering',
    objectPosition: 'center 52%',
  },
  {
    id: 'g-27',
    src: asset('/assets/aistudio/624550522_18386022646151427_2316906984202858351_n_9283867c.jpg'),
    alt: 'Ketering sto na otvorenom sa mini burgerima sa susamom, hrskavim pilećim štapićima, brusketama sa paradajzom i slanim kanapeima',
    caption: 'Ketering na otvorenom — mini burgeri sa susamom, hrskava piletina, bruskete i kanapei',
    category: 'Rođendani',
    serviceTag: 'ketering',
    objectPosition: 'center 28%',
  },
  {
    id: 'g-28',
    src: asset('/assets/aistudio/637703355_18565851040026963_2161989629482630441_n_ec939f31.jpg'),
    alt: 'Praznično ukrašena novogodišnja jelka u sali Restorana Agape sa postavljenim svečanim stolovima u pozadini',
    caption: 'Zimski i novogodišnji ambijent sale Restorana Agape za praznične proslave',
    category: 'Poslovno',
    serviceTag: 'proslave',
    objectPosition: 'center 45%',
  },
  {
    id: 'g-29',
    src: asset('/assets/aistudio/621235701_18348895981224545_1800425247211187931_n_adb3e295.jpg'),
    alt: 'Svečano hladno predjelo sa punjenim pilećim rolatima, suhomesnatim, kuvanim jajima, pečenom paprikom i korpicama sa salatama',
    caption: 'Svečano predjelo — punjeni pileći rolati, suhomesnato, pečena paprika i korpice',
    category: 'Svadbe',
    serviceTag: 'proslave',
    objectPosition: 'center center',
  },
  {
    id: 'g-30',
    src: asset('/assets/aistudio/619912523_18305683816283816_1278988138724868369_n_1d675daf.jpg'),
    alt: 'Klasično domaće predjelo sa suhomesnatim, ruskom salatom, mariniranim sirom, kačkavaljem, slanim rolatima i štapićima sa makom',
    caption: 'Domaće hladno predjelo — selekcija suhomesnatog, ruska salata, sirevi i slani rolati',
    category: 'Slave',
    serviceTag: 'proslave',
    objectPosition: 'center center',
  },
  {
    id: 'g-31',
    src: asset('/assets/aistudio/627671193_18438316057105343_2384792654081095310_n_f0b6963e.jpg'),
    alt: 'Oval tradicionalnog predjela — pečenica, goveđa pršuta, kulen, domaće pihtije, kajmak sa maslinama, kačkavalj i beli sir',
    caption: 'Tradicionalno predjelo — pečenica, pršuta, kulen, kajmak, pihtije i domaći sirevi',
    category: 'Slave',
    serviceTag: 'proslave',
    objectPosition: 'center 48%',
  },
  {
    id: 'g-32',
    src: asset('/assets/aistudio/628452961_18388381567151896_5634692890945033308_n_4b9ea2e1.jpg'),
    alt: 'Tanjiri sa domaćim slanim rolatima od spanaća i paprike, mladim belim sirom, zelenim maslinama i čeri paradajzom',
    caption: 'Domaći slani rolati, beli sir, masline i svež čeri paradajz za porodična slavlja',
    category: 'Slave',
    serviceTag: 'proslave',
    objectPosition: 'center 55%',
  },
  {
    id: 'g-33',
    src: asset('/assets/aistudio/638870286_18563849683050814_6692838082724458572_n_87b9d55d.jpg'),
    alt: 'Kolaž četiri glavna jela kuhinje Agape — medaljoni u sosu od višanja, meso u sosu od pečuraka, stek sa slaninom i rolovana piletina',
    caption: 'Specijaliteti kuhinje Agape — medaljoni u sosu od višanja, pečuraka i rolovana piletina',
    category: 'Kuhinja i jela',
    serviceTag: 'proslave',
    objectPosition: 'center center',
  },
  {
    id: 'g-34',
    src: asset('/assets/aistudio/625008661_18333553453241657_3140236652990688152_n_a9dcee17.jpg'),
    alt: 'Bogati ovali mešanog mesa sa roštilja — rolovana piletina u slanini, domaće kobasice, ćevapi, vrat i pekarski krompir',
    caption: 'Mešano meso sa roštilja — rolovana piletina, kobasice, ćevapi i pekarski krompir',
    category: 'Kuhinja i jela',
    serviceTag: 'proslave',
    objectPosition: 'center center',
  },
  {
    id: 'g-35',
    src: asset('/assets/aistudio/628183332_18443679790107320_5302860384564517911_n_86328135.jpg'),
    alt: 'Drvena daska sa roštilja — rolovane kobasice, ćevapi, pileći i svinjski file sa crvenim lukom i svežim paradajzom',
    caption: 'Daska sa roštilja za društvo — rolovane kobasice, ćevapi, pileći i svinjski file',
    category: 'Kuhinja i jela',
    serviceTag: 'proslave',
    objectPosition: 'center 52%',
  },
  {
    id: 'g-36',
    src: asset('/assets/aistudio/635011595_18568393912048959_7229915426951143442_n_143554f1.jpg'),
    alt: 'Drvena daska sa pohovanim punjenim paprikama sa pavlakom, pohovanim kačkavaljem, pomfritom, belim sirom i sosevima',
    caption: 'Pohovane punjene paprike sa pavlakom, pohovani kačkavalj, pomfrit i domaći sosevi',
    category: 'Kuhinja i jela',
    serviceTag: 'proslave',
    objectPosition: 'center center',
  },
  {
    id: 'g-37',
    src: asset('/assets/aistudio/626550836_18357181234206084_7579418733319076388_n_c758c47a.jpg'),
    alt: 'Hrskavi pohovani pileći štapići sa pekarskim krompirom, kriškama limuna, tartar sosom i kupus salatom u zemljanoj činiji',
    caption: 'Hrskavi pileći štapići sa pekarskim krompirom, tartar sosom i kupus salatom',
    category: 'Kuhinja i jela',
    serviceTag: 'proslave',
    objectPosition: 'center center',
  },
  {
    id: 'g-38',
    src: asset('/assets/aistudio/625983873_18387797314150647_8119110664207103345_n_3c913f82.jpg'),
    alt: 'Restoranski sto sa Karađorđevom šniclom, pohovanom šniclom, ćevapima sa pekarskim krompirom i svežom šopskom salatom',
    caption: 'Domaći ručak u restoranu — Karađorđeva šnicla, ćevapi, pohovana piletina i šopska salata',
    category: 'Kuhinja i jela',
    serviceTag: 'proslave',
    objectPosition: 'center center',
  },
  {
    id: 'g-39',
    src: asset('/assets/aistudio/624587571_18310621876264413_3850377274641032054_n_828cdf56.jpg'),
    alt: 'Pileći file na žaru poslužen sa začinjenim pekarskim krompirom, čeri paradajzom i tartar sosom',
    caption: 'Pileći file na žaru sa začinjenim krompirom, čeri paradajzom i tartar sosom',
    category: 'Kuhinja i jela',
    serviceTag: 'proslave',
    objectPosition: 'center center',
  },
  {
    id: 'g-40',
    src: asset('/assets/aistudio/621533443_18341858359239719_8307082838877833782_n_fcb97f95.jpg'),
    alt: 'Sveža vitaminska salata od kupusa i šargarepe sa limunom, paradajzom, krastavcem i paprikom',
    caption: 'Sveža sezonska salata sa kupusom, šargarepom, paradajzom, krastavcem i paprikom',
    category: 'Kuhinja i jela',
    serviceTag: 'proslave',
    objectPosition: 'center center',
  },
  {
    id: 'g-41',
    src: asset('/assets/aistudio/628826645_18568766320002958_8991774433353077497_n_95722fd6.jpg'),
    alt: 'Topli zapečeni sendviči sa topljenim kačkavaljem, pavlakom, svežim paradajzom i šargarepom',
    caption: 'Topli zapečeni sendviči sa topljenim kačkavaljem, pavlakom i svežim povrćem',
    category: 'Kuhinja i jela',
    serviceTag: 'proslave',
    objectPosition: 'center center',
  },
];

export const FACEBOOK_REVIEWS = [
  {
    id: 'rev-1',
    quote:
      '„Bravo, najbolji ste! Sve je bilo besprekorno — od same postavke i dekoracije do poslednjeg zalogaja. Gosti su bili oduševljeni i hranom i uslugom.“',
    author: 'Gošća sa Facebook stranice',
    context: 'Preporuka · Proslava i ketering',
    source: 'Facebook · Restoran AGAPE',
  },
  {
    id: 'rev-2',
    quote:
      '„Svaka čast celoj ekipi na profesionalnosti. Nismo morali ni o čemu da brinemo na dan krštenja — došli su ranije, sve postavili i ostavili utisak za pamćenje.“',
    author: 'Domaćini iz Mladenovca',
    context: 'Preporuka · Krštenje i slatki sto',
    source: 'Facebook · Restoran AGAPE',
  },
  {
    id: 'rev-3',
    quote:
      '„Prijatan i topao ambijent sale i prelepa bašta za porodična okupljanja. Hrana ukusna, porcije bogate, a osoblje ljubazno i nenametljivo.“',
    author: 'Recenzija gosta',
    context: 'Preporuka · Proslava u restoranu',
    source: 'Facebook · Restoran AGAPE',
  },
  {
    id: 'rev-4',
    quote:
      '„Posna trpeza i slatki sto su izgledali nestvarno lepo. Retko ko u Mladenovcu radi ketering na ovom nivou gde svaki detalj na stolu ima smisla.“',
    author: 'Domaćini iz okoline Mladenovca',
    context: 'Preporuka · Slavski ketering',
    source: 'Facebook · Restoran AGAPE',
  },
];

export const CATERING_PACKAGES = [
  {
    name: 'Zalogaji',
    audience: 'Manja okupljanja, dečiji rođendani (uključujući igraonice poput Play Land-a), poslovne proslave',
    includes:
      'Slani i slatki finger food, kanapei, voćne i sir daske, stolnjaci i kompletna postavka stola',
    priceNote: 'Cena po dogovoru (zavisi od broja gostiju)',
  },
  {
    name: 'Topla trpeza',
    audience: 'Krštenja, slave, porodični ručkovi i jubileji na vašoj adresi',
    includes:
      'Kuvana jela i roštilj, prilozi, sezonske salate, domaći hleb, posude za održavanje toplote, postavka i posluženje',
    priceNote: 'Cena po dogovoru (mogućnost posne varijante)',
  },
  {
    name: 'Kompletan događaj',
    audience: 'Svadbe, veće porodične proslave i svečani korporativni događaji',
    includes:
      'Cela trpeza (slani zalogaji i topla jela), slatki sto, cvetna dekoracija, osoblje za posluženje, posuđe, pribor i raspremanje',
    priceNote: 'Individualna ponuda u roku od 24 sata',
  },
];

export const CATERING_ZONES = [
  'Mladenovac',
  'Sopot',
  'Aranđelovac',
  'Mali Požarevac',
  'Jug Beograda',
];

export const CATERING_FAQ = [
  {
    question: 'Koliko unapred je potrebno rezervisati ketering?',
    answer:
      'Za vikend termine, slave i krštenja preporučujemo da se javite najmanje 10 do 14 dana unapred. Za veće proslave i svadbe idealno je rezervisati termin mesec dana ranije, dok za manja okupljanja često možemo izaći u susret i u kraćem roku.',
  },
  {
    question: 'Koji je minimalan broj gostiju za ketering?',
    answer:
      'Ketering najčešće organizujemo za događaje od 20 do 150 gostiju. Ako planirate intimnije okupljanje za manji broj ljudi, pošaljite nam upit ili pozovite 064 910 0558 kako bismo predložili najbolju opciju.',
  },
  {
    question: 'Da li donosite svoje posuđe, pribor i stalke?',
    answer:
      'Da. U zavisnosti od dogovorenog paketa, obezbeđujemo kompletan inventar — tanjire, escajg, čaše, drvene daske, mesingane stalke za slatki sto i posude koje održavaju jela toplim tokom cele proslave.',
  },
  {
    question: 'Da li postavljate i dekorišete stolove na našoj lokaciji?',
    answer:
      'Da — to je ono po čemu se razlikujemo od klasične dostave hrane. Naš tim dolazi pre početka događaja, postavlja lanene stolnjake, cvetnu dekoraciju i svaku tacnu tako da sve bude spremno pre dolaska prvog gosta.',
  },
  {
    question: 'Da li obezbeđujete osoblje za posluženje i raspremanje?',
    answer:
      'Po želji klijenta, naš konobarski i ketering tim ostaje tokom celog događaja da brine o posluženju, dopunjavanju trpeze i piću, a na kraju proslave rasprema inventar i ostavlja prostor uredan.',
  },
];

export const RESTAURANT_EVENT_TYPES = [
  {
    title: 'Dečiji rođendani',
    description:
      'Topao i bezbedan prostor za porodicu i prijatelje, uz meni prilagođen i najmlađima i odraslima. Po želji dodajemo i tematski slatki sto.',
  },
  {
    title: 'Krštenja',
    description:
      'Svečani porodični ručak u dnevnom svetlu sale ili bašte, sa pažljivo uklopljenom belom i prirodnom cvetnom dekoracijom stola.',
  },
  {
    title: 'Slave',
    description:
      'Domaćinska mrsna ili kompletna posna slavska trpeza, bez stresa u kuhinji. Vi dočekujete goste, mi vodimo računa o svakom toku jela.',
  },
  {
    title: 'Svadbe',
    description:
      'Intimne svadbene proslave do 95 gostiju, uz mogućnost organizacije ceremonije venčanja na otvorenom u našoj natkrivenoj bašti.',
  },
  {
    title: 'Poslovni ručkovi',
    description:
      'Miran ambijent za timska okupljanja, godišnjice firmi i ručkove sa partnerima, uz tačan tajming posluženja i dogovoren meni.',
  },
  {
    title: 'Daće i parastosi',
    description:
      'Dostojanstvena i tiha organizacija u kratkom roku, sa tradicionalnom mrsnom ili posnom trpezom i potpunom brigom našeg osoblja.',
  },
];

export const HALL_FEATURES = [
  { label: 'Kapacitet sale', value: 'Do 95 gostiju sedeći' },
  { label: 'Raspored stolova', value: 'Prilagodljiv tipu događaja' },
  { label: 'Komfor', value: 'Klimatizovana sala tokom cele godine' },
  { label: 'Muzika', value: 'Obezbeđeno ozvučenje i prostor za bend' },
  { label: 'Dolazak', value: 'Parking za goste u neposrednoj blizini' },
  { label: 'Letnja varijanta', value: 'Natkrivena bašta i terasa za ceremonije' },
];

export const PAGE_META: Record<
  RoutePath,
  {
    title: string;
    description: string;
    noindex?: boolean;
    schemaType: 'Restaurant' | 'Service' | 'None';
    serviceName?: string;
  }
> = {
  '/': {
    title: 'Restoran Agape — Proslave i ketering Mladenovac',
    description:
      'Proslave u sali i bašti, kompletan ketering sa postavkom, posna trpeza i slatki sto u Mladenovcu i okolini. Odgovaramo u roku od 24 sata.',
    schemaType: 'Restaurant',
  },
  '/jelovnik': {
    title: 'Jelovnik — Restoran Agape Mladenovac',
    description:
      'Ceo jelovnik Restorana Agape u Mladenovcu: kuvana jela, roštilj, jela po porudžbini, riba, salate i posna ponuda, sa cenama u dinarima.',
    schemaType: 'Service',
    serviceName: 'Jelovnik restorana Agape',
  },
  '/ketering-mladenovac': {
    title: 'Ketering Mladenovac — Kompletna postavka i hrana | Agape',
    description:
      'Ketering u Mladenovcu i okolini za krštenja, dečije rođendane, slave i svadbe. Zalogaji, topla trpeza, posni meni, dekoracija i osoblje.',
    schemaType: 'Service',
    serviceName: 'Ketering u Mladenovcu i okolini',
  },
  '/proslave': {
    title: 'Restoran za proslave Mladenovac — Sala i bašta | Agape',
    description:
      'Svečana sala do 95 gostiju i natkrivena bašta u Mladenovcu za krštenja, rođendane, slave i svadbe. Kosmajska 21 — zatražite slobodan termin.',
    schemaType: 'Service',
    serviceName: 'Proslave u restoranu i bašti Agape Mladenovac',
  },
  '/slatki-sto': {
    title: 'Slatki sto Mladenovac — Torte, kolači i postavka | Agape',
    description:
      'Slatki sto za krštenja, rođendane i svadbe u Mladenovcu. Sitni kolači, torte, sezonsko voće, stalci i dekoracija usklađena sa temom proslave.',
    schemaType: 'Service',
    serviceName: 'Slatki sto za proslave Mladenovac',
  },
  '/hvala': {
    title: 'Hvala na upitu | Restoran Agape Mladenovac',
    description: 'Primili smo vaš upit za proslavu ili ketering u Restoranu Agape.',
    noindex: true,
    schemaType: 'None',
  },
};

/**
 * Pretvara internu rutu ("/proslave") u href koji radi i kada sajt stoji
 * u podfolderu (GitHub Pages demo: /Agape-restoran/), i kada stoji na
 * sopstvenom domenu (/).
 */
export function asset(path: string): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  return `${base}${path}`;
}

export function toHref(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  if (path.startsWith('#')) return path;
  return `${base.replace(/\/$/, '')}${path}`;
}

/** Stavke posne slavske trpeze, prema objavi restorana na Instagramu (decembar 2026). */
export const POSNA_TRPEZA: string[] = [
  'Raznovrsna posna predjela',
  'Prebranac',
  'Posne sarme',
  'Riblja čorba',
  'Riba',
];
