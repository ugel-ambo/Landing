export interface InstitucionEducativa {
  id: string;
  nombre: string;
  descripcion?: string;
  enlace: string;
  tipo?: "facebook" | "web";
}

export const INSTITUCIONES_EDUCATIVAS: InstitucionEducativa[] = [
  {
    id: "juan-jose-crespo-castillo",
    nombre: "I.E. Juan José Crespo y Castillo",
    descripcion: "",
    enlace: "https://web.facebook.com/juanjose.crespocastillo.50?_rdc=1&_rdr#",
    tipo: "facebook",
  },
  {
    id: "ricardo-florez-gutierrez",
    nombre: "I.E. Ricardo Flórez Gutiérrez",
    descripcion: "",
    enlace: "https://web.facebook.com/profile.php?id=61556284379162&_rdc=1&_rdr#",
    tipo: "facebook",
  },
  {
    id: "gregorio-cartegena",
    nombre: "I.E. Gregorio Cartagena",
    descripcion: "",
    enlace: "https://web.facebook.com/profile.php?id=61577651150853&_rdc=1&_rdr#",
    tipo: "facebook",
  },
  {
    id: "julio-benavides-sanguinetti",
    nombre: "I.E. Julio Benavides Sanguinetti",
    descripcion: "",
    enlace: "https://web.facebook.com/iejuliobenavidessanguinetti?_rdc=1&_rdr#",
    tipo: "facebook",
  },
  {
    id: "antonio-brack-egg",
    nombre: "I.E. Antonio Brack Egg",
    enlace: "https://www.facebook.com/profile.php?id=100060474985605",
    tipo: "facebook",
  },
  {
    id: "luisa-maria-cuculiza-33388",
    nombre: "I.E. N.° 33388 Luisa María Cuculiza",
    enlace: "https://www.facebook.com/share/1Ep7BordnB/",
    tipo: "facebook",
  },
  {
    id: "everardo-zevallos-avila-estancia-pata",
    nombre: "I.E. Everardo Zevallos Avila Estancia Pata",
    enlace: "https://www.facebook.com/people/Everardo-Zevallos-Avila-Estancia-Pata/pfbid02iJRDV16FcQNA8QgYJr2GeWpBaVraYtSnKkzi12YHmXdKLUD8h4hkBLtQGeaJMzYLl/",
    tipo: "facebook",
  },
  {
    id: "32161-cped-matihuaca",
    nombre: "I.E. N.° 32161 Cped Matihuaca",
    enlace: "https://www.facebook.com/people/IE-32161-Cped-Matihuaca/61564613152715/",
    tipo: "facebook",
  },
  {
    id: "33290-villa-tingo",
    nombre: "I.E. 33290 Villa Tingo",
    enlace: "https://www.facebook.com/ie33290villatingo?rdid=jwHIZ1lVyt758AEM&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1G2VjtgqHi%2F#",
    tipo: "facebook",
  },
  {
    id: "ricardo-palma-soriano",
    nombre: "I.E. Ricardo Palma Soriano",
    enlace: "https://www.facebook.com/ricardo.palmasoriano.98",
    tipo: "facebook",
  },
  {
    id: "simon-bolivar-angasmarca",
    nombre: "I.E. Simón Bolívar",
    enlace: "https://www.facebook.com/people/I-E-Sim%C3%B3n-Bol%C3%ADvar-Angasmarca-2026/61588347886580/",
    tipo: "facebook",
  },
  {
    id: "259-huandobamba",
    nombre: "I.E. 259 Huandobamba",
    enlace: "https://www.facebook.com/i.e.n259?rdid=JnXlg1JmtoMsX3tz&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1JBiETZwmy%2F#",
    tipo: "facebook",
  },
  {
    id: "32187-leoncio-prado-rodeo",
    nombre: "I.E. 32187 Leoncio Prado de Rodeo",
    enlace: "https://www.facebook.com/IELEONCIOPRADODERODEO?notif_id=1794571932821098&notif_t=page_user_activity&ref=notif",
    tipo: "facebook",
  },
  {
    id: "victor-raul-haya-de-la-torre",
    nombre: "I.E. Víctor Raúl Haya de la Torre",
    enlace: "https://www.facebook.com/people/IE-Victor-Raul-Haya-De-La-Torre-San-Rafael/61574840576980/?locale=es_LA",
    tipo: "facebook",
  },
  {
    id: "inicial-044-santa-rosa",
    nombre: "I.E. Inicial 044 Santa Rosa",
    enlace: "https://www.facebook.com/people/Instituci%C3%B3n-Educativa-Inicial-044-Santa-Rosa-Tomayquichua/100063623524496/?rdid=1ncUAiaEvJHT3Xlg&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1BaDi36rPx%2F",
    tipo: "facebook",
  },
  {
    id: "cesar-morales-negrete",
    nombre: "I.E. César Morales Negrete",
    enlace: "https://www.facebook.com/people/IE-Cesar-Morales-Negrete-acochacan/100091194875061/?rdid=KpsFmgnRcTFZKIJA&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1CRUBMozXU%2F",
    tipo: "facebook",
  },
];

export const MAX_PLANCK_ENLACES = [
  { nombre: "Facebook", enlace: "https://www.facebook.com/share/1DFwLYSrFL/", tipo: "facebook" },
  { nombre: "Página web", enlace: "https://iestpmaxplanck.edu.pe/", tipo: "web" },
] as const;
