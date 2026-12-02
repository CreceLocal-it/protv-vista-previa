"use strict";
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // src/sitio/datos.ts
  var SITIO = {
    negocio: {
      nombre: "Pro.TV",
      nombreCorto: "Pro.TV",
      rubro: "Instalaci\xF3n de soportes de TV",
      rubroCorto: "soportes de TV",
      tipoSchema: "HomeAndConstructionBusiness",
      zonaCorta: "CABA y zona norte",
      localidad: "Ciudad de Buenos Aires",
      provincia: "Buenos Aires",
      descripcion: "Pro.TV instala soportes de televisor en CABA y zona norte, en paredes de ladrillo, hormig\xF3n y Durlock, para pantallas de 43 a 115 pulgadas.",
      telefono: {
        mostrar: "11 3138-1122",
        completo: "+54 9 11 3138-1122",
        e164: "+5491131381122"
      },
      whatsapp: "5491131381122",
      direccion: {
        localidad: "Ciudad de Buenos Aires",
        provincia: "Buenos Aires",
        texto: "CABA y zona norte"
      },
      horarios: [
        {
          dia: "Lunes",
          abre: "08:00",
          cierra: "23:00"
        },
        {
          dia: "Martes",
          abre: "08:00",
          cierra: "23:00"
        },
        {
          dia: "Mi\xE9rcoles",
          abre: "08:00",
          cierra: "23:00"
        },
        {
          dia: "Jueves",
          abre: "08:00",
          cierra: "23:00"
        },
        {
          dia: "Viernes",
          abre: "08:00",
          cierra: "23:00"
        },
        {
          dia: "S\xE1bado",
          abre: "08:00",
          cierra: "23:00"
        },
        {
          dia: "Domingo",
          abre: "11:00",
          cierra: "23:00"
        }
      ],
      redes: {
        instagram: "https://www.instagram.com/instalador_soporte_tv/"
      },
      instagramUsuario: "@instalador_soporte_tv"
    },
    web: {
      dominio: "https://protv-instalaciones.com",
      logo: "/images/logo.png",
      logoAncho: 420,
      logoAlto: 143,
      actualizado: "2026-12-02"
    },
    textos: {
      topbar: "Instalaci\xF3n de soportes de TV \xB7 CABA y zona norte",
      cta: "Ped\xED tu presupuesto",
      ctaCorto: "Ped\xED presupuesto",
      ctaHero: "Ped\xED tu presupuesto",
      formAyuda: "Contanos qu\xE9 televisor ten\xE9s, la pared y la zona, y te pasamos el precio.",
      formMensaje: "Pulgadas, tipo de pared o algo m\xE1s",
      formOtros: ["Otro"],
      gracias: "Te contactamos con el precio. Si quer\xE9s adelantar, mandanos una foto de la pared por WhatsApp.",
      contactoTexto: "Escribinos por WhatsApp o complet\xE1 el formulario.",
      legalPie: "Emitimos factura C electr\xF3nica",
      waPop: "\xBFQuer\xE9s instalar tu TV? Escribinos por WhatsApp con las pulgadas y la pared.",
      sinCargo: "Pedilo por WhatsApp o con el formulario y te pasamos el precio seg\xFAn el televisor, la pared y la zona.",
      whatsappHola: "Hola, quiero un presupuesto para instalar un soporte de TV",
      pie: "Instalaci\xF3n de soportes de TV en CABA y zona norte.",
      contactoTitulo: "Instalemos <em>tu televisor</em>",
      trabajos: "instalaciones",
      galeriaTitulo: "Instalaciones <em>hechas</em>",
      resenasTitulo: "Lo que dicen <em>nuestros clientes</em>",
      calificaCta: "\xBFYa instalamos tu TV? Calificanos",
      servicioGaleria: "{servicio} <em>instalado</em>",
      servicioCierre: "{servicio} <em>para tu TV</em>",
      servicioCierreTexto: "Decinos las pulgadas, la pared y la zona, y te pasamos el precio.",
      zonaH1: "Instalaci\xF3n de soporte de TV <em>en {zona}</em>",
      zonaSub: "Instalamos soportes fijos, m\xF3viles, de techo y autom\xE1ticos en {zona}, para televisores de 43 a 115 pulgadas.",
      zonaPorQue: "Tu TV colgada en {zona}, <em>resuelta</em>",
      zonaCierre: "Instal\xE1 tu TV en {zona}",
      zonaCierreTexto: "Decinos las pulgadas y la pared, y te pasamos el precio."
    },
    paginas: {
      servicios: {
        foto: "/images/soporte-movil-doble-brazo.jpg",
        h1: "Soportes de TV <em>que instalamos</em>",
        sub: "Fijos, m\xF3viles, de techo y autom\xE1ticos, con el televisor colgado y funcionando."
      },
      zonas: {
        foto: "/images/tv-grande-living.jpg",
        h1: "D\xF3nde <em>instalamos</em>",
        sub: "Toda CABA y el corredor norte, de Olivos a Cardales."
      },
      galeria: {
        foto: "/images/tv-sobre-panel-de-madera.jpg",
        h1: "Instalaciones <em>hechas</em>",
        sub: "Fotos de instalaciones de soportes de TV hechas por Pro.TV: fijos, m\xF3viles y televisores grandes.",
        titulo: "Fotos de <em>instalaciones</em>"
      }
    },
    inicio: {
      foto: "/images/tv-grande-living.jpg",
      h1: "Instalaci\xF3n de soportes de TV <em>en CABA y zona norte</em>",
      sub: "Vos dec\xEDs d\xEDa y horario. Nosotros elegimos el soporte, lo llevamos, lo amuramos y dejamos la TV colgada y funcionando.",
      datos: [
        ["+3500", "instalaciones"],
        ["43 a 115\u2033", "televisores"],
        ["4", "tipos de pared"]
      ],
      cierre: {
        titulo: "Tu TV colgada, <em>sin vueltas</em>",
        texto: "Decinos las pulgadas, la pared y la zona, y te pasamos el precio por WhatsApp."
      }
    },
    nosotros: {
      titulo: "Solo hacemos <em>soportes de TV</em>",
      texto: "Nos dedicamos a una sola cosa: que tu televisor quede colgado en la pared, instalado y funcionando. Elegimos el soporte que corresponde y lo llevamos a tu domicilio.",
      foto: "/images/soporte-fijo-tv-nivelado.jpg",
      fotoAlt: "Soporte fijo nivelado con l\xE1ser sobre un panel",
      puntos: [
        ["Llave en mano", "Soporte e instalaci\xF3n en un solo servicio.", "layers"],
        ["Cada pared, su anclaje", "Ladrillo, ladrillo hueco, hormig\xF3n y Durlock.", "shield"],
        ["Nivelaci\xF3n l\xE1ser", "El soporte se nivela con l\xE1ser.", "ruler"],
        ["Conexi\xF3n el\xE9ctrica de la TV", "Resolvemos el tomacorriente si hace falta.", "bolt"]
      ]
    },
    proceso: {
      titulo: "As\xED <em>trabajamos</em>",
      lead: "Todo por WhatsApp, sin vueltas.",
      pasos: [
        ["Escribinos", "Decinos las pulgadas, la pared y la zona."],
        ["Te pasamos el precio", "Seg\xFAn el televisor y la pared."],
        ["Coordinamos", "Eleg\xEDs d\xEDa y horario."],
        ["Instalamos", "Vamos con el soporte y dejamos la TV funcionando."]
      ]
    },
    servicios: [
      {
        slug: "instalacion-de-soporte-de-tv",
        nombre: "Instalaci\xF3n de soporte de TV",
        corto: "El servicio completo: soporte, anclaje y televisor colgado y funcionando.",
        h1: "Instalaci\xF3n de soporte de TV <em>en CABA y zona norte</em>",
        foto: "/images/tv-grande-living.jpg",
        intro: "Instalamos tu televisor en la pared en CABA y zona norte: elegimos el soporte, lo llevamos, lo amuramos y dejamos la TV colgada y funcionando.",
        beneficios: [
          ["Llave en mano", "Vemos qu\xE9 soporte va con tu televisor y te lo llevamos.", "layers"],
          ["Seg\xFAn tu pared", "Ladrillo, ladrillo hueco, hormig\xF3n o Durlock.", "shield"],
          ["Nivelado con l\xE1ser", "El soporte se nivela con l\xE1ser antes de colgar la TV.", "ruler"]
        ],
        incluye: [
          "Elecci\xF3n del soporte para tu televisor",
          "Traslado del soporte a tu domicilio",
          "Anclaje seg\xFAn el tipo de pared",
          "Nivelaci\xF3n l\xE1ser",
          "Televisor colgado y funcionando"
        ],
        fotos: [
          "/images/tv-grande-living.jpg",
          "/images/tv-sobre-panel-de-madera.jpg",
          "/images/tv-en-pared-nivel-laser.jpg",
          "/images/tv-instalado-soporte-pared.jpg",
          "/images/tv-marco-madera-en-pared.jpg"
        ],
        faq: [
          [
            "\xBFVenden el soporte solo?",
            "No. El soporte va con la instalaci\xF3n: elegimos el adecuado para tu televisor y lo llevamos."
          ],
          [
            "\xBFEn qu\xE9 paredes instalan?",
            "En ladrillo com\xFAn, ladrillo hueco, hormig\xF3n y Durlock. El anclaje se elige seg\xFAn la pared."
          ],
          [
            "\xBFDe qu\xE9 tama\xF1o pueden ser los televisores?",
            "Instalamos televisores de 43 a 115 pulgadas."
          ]
        ]
      },
      {
        slug: "soporte-fijo-para-tv",
        nombre: "Soporte fijo",
        corto: "Para dejar el televisor pegado a la pared.",
        h1: "Instalaci\xF3n de <em>soporte fijo</em> para TV",
        foto: "/images/soporte-fijo-tv-nivelado.jpg",
        intro: "Instalaci\xF3n de soporte fijo para televisor en CABA y zona norte. La TV queda pegada a la pared, con el anclaje que corresponde a cada pared.",
        beneficios: [
          ["Pegado a la pared", "El televisor queda al ras, sin brazo a la vista.", "hand"],
          ["Nivelado con l\xE1ser", "Queda derecho desde el principio.", "ruler"],
          [
            "Resolvemos el tomacorriente",
            "Si el enchufe molesta, lo resolvemos para que la TV apoye.",
            "bolt"
          ]
        ],
        incluye: [
          "Soporte fijo adecuado a la TV",
          "Anclaje seg\xFAn la pared",
          "Nivelaci\xF3n l\xE1ser",
          "Colgado del televisor"
        ],
        fotos: [
          "/images/soporte-fijo-tv-nivelado.jpg",
          "/images/tv-sobre-panel-de-madera.jpg",
          "/images/tv-marco-madera-en-pared.jpg",
          "/images/tv-instalado-soporte-pared.jpg"
        ],
        faq: [
          [
            "\xBFY si el tomacorriente queda detr\xE1s de la TV?",
            "Lo resolvemos para que el televisor quede pegado a la pared."
          ],
          [
            "\xBFEn qu\xE9 paredes instalan?",
            "En ladrillo com\xFAn, ladrillo hueco, hormig\xF3n y Durlock. El anclaje se elige seg\xFAn la pared."
          ],
          [
            "\xBFDe qu\xE9 tama\xF1o pueden ser los televisores?",
            "Instalamos televisores de 43 a 115 pulgadas."
          ]
        ]
      },
      {
        slug: "soporte-movil-para-tv",
        nombre: "Soporte m\xF3vil",
        corto: "Con brazo articulado, para girar y acercar la pantalla.",
        h1: "Instalaci\xF3n de <em>soporte m\xF3vil</em> para TV",
        foto: "/images/soporte-movil-brazo-extendido.jpg",
        intro: "Instalaci\xF3n de soporte m\xF3vil con brazo para televisor en CABA y zona norte. Gir\xE1s y acerc\xE1s la pantalla seg\xFAn desde d\xF3nde mir\xE1s.",
        beneficios: [
          ["Gir\xE1s la pantalla", "La orient\xE1s hacia el sill\xF3n, la mesa o la cama.", "refresh"],
          ["Brazo amurado firme", "El anclaje se define seg\xFAn la pared.", "shield"],
          ["Nivelado con l\xE1ser", "Se nivela antes de colgar la TV.", "ruler"]
        ],
        incluye: [
          "Soporte m\xF3vil adecuado a la TV",
          "Anclaje seg\xFAn la pared",
          "Nivelaci\xF3n l\xE1ser",
          "Colgado del televisor"
        ],
        fotos: [
          "/images/soporte-movil-brazo-extendido.jpg",
          "/images/soporte-articulado-tv-pared.jpg",
          "/images/soporte-movil-doble-brazo.jpg",
          "/images/soporte-movil-tv-nivel-laser.jpg"
        ],
        faq: [
          [
            "\xBFSe puede poner un soporte m\xF3vil en Durlock?",
            "Instalamos en Durlock. El anclaje se define seg\xFAn la pared y el televisor."
          ],
          [
            "\xBFEn qu\xE9 paredes instalan?",
            "En ladrillo com\xFAn, ladrillo hueco, hormig\xF3n y Durlock. El anclaje se elige seg\xFAn la pared."
          ],
          [
            "\xBFDe qu\xE9 tama\xF1o pueden ser los televisores?",
            "Instalamos televisores de 43 a 115 pulgadas."
          ]
        ]
      },
      {
        slug: "soporte-de-techo-para-tv",
        nombre: "Soporte de techo",
        corto: "Para colgar el televisor del techo.",
        h1: "Instalaci\xF3n de <em>soporte de techo</em> para TV",
        foto: "/images/soporte-de-techo-tv-plegado.jpg",
        intro: "Instalaci\xF3n de soporte de techo para televisor en CABA y zona norte. Vemos qu\xE9 soporte va con tu pantalla y lo llevamos.",
        beneficios: [
          ["Sin ocupar la pared", "El televisor cuelga del techo.", "layers"],
          ["El soporte que corresponde", "Lo elegimos seg\xFAn el televisor.", "check"],
          ["Instalado y funcionando", "Te lo dejamos listo para usar.", "tool"]
        ],
        incluye: ["Soporte de techo adecuado a la TV", "Anclaje", "Colgado del televisor"],
        fotos: [
          "/images/soporte-de-techo-tv-plegado.jpg",
          "/images/soporte-de-techo-tv-living.jpg",
          "/images/soporte-de-techo-hormigon.jpg"
        ],
        faq: [
          ["\xBFLlevan el soporte?", "S\xED, vamos con el soporte que corresponde a tu televisor."],
          [
            "\xBFEn qu\xE9 paredes instalan?",
            "En ladrillo com\xFAn, ladrillo hueco, hormig\xF3n y Durlock. El anclaje se elige seg\xFAn la pared."
          ],
          [
            "\xBFDe qu\xE9 tama\xF1o pueden ser los televisores?",
            "Instalamos televisores de 43 a 115 pulgadas."
          ]
        ]
      },
      {
        slug: "soporte-automatico-para-tv",
        nombre: "Soporte autom\xE1tico",
        corto: "Soportes autom\xE1ticos, instalados y funcionando.",
        h1: "Instalaci\xF3n de <em>soporte autom\xE1tico</em> para TV",
        foto: "/images/tv-marco-madera-en-pared.jpg",
        intro: "Instalaci\xF3n de soportes autom\xE1ticos para televisor en CABA y zona norte, con el servicio completo hasta dejar la TV funcionando.",
        beneficios: [
          ["El soporte que corresponde", "Lo elegimos seg\xFAn el televisor.", "check"],
          ["Anclaje seg\xFAn la pared", "Ladrillo, ladrillo hueco, hormig\xF3n o Durlock.", "shield"],
          ["Instalado y funcionando", "Te lo dejamos listo para usar.", "tool"]
        ],
        incluye: [
          "Soporte autom\xE1tico adecuado a la TV",
          "Anclaje seg\xFAn la pared",
          "Colgado del televisor"
        ],
        fotos: [
          "/images/tv-marco-madera-en-pared.jpg",
          "/images/tv-sobre-panel-de-madera.jpg",
          "/images/tv-instalado-soporte-pared.jpg"
        ],
        faq: [
          [
            "\xBFCu\xE1nto sale un soporte autom\xE1tico?",
            "Depende del televisor y de la pared. Escribinos y te pasamos el precio."
          ],
          [
            "\xBFEn qu\xE9 paredes instalan?",
            "En ladrillo com\xFAn, ladrillo hueco, hormig\xF3n y Durlock. El anclaje se elige seg\xFAn la pared."
          ],
          [
            "\xBFDe qu\xE9 tama\xF1o pueden ser los televisores?",
            "Instalamos televisores de 43 a 115 pulgadas."
          ]
        ]
      }
    ],
    serviciosLead: "Eleg\xED el tipo de soporte para ver qu\xE9 incluye.",
    zonas: [
      {
        slug: "palermo",
        nombre: "Palermo",
        confirmada: true,
        foto: "/images/tv-grande-living.jpg",
        linea: "Instalaci\xF3n de soportes de TV",
        localidades: ["Palermo", "Palermo Hollywood", "Palermo Soho", "Las Ca\xF1itas"],
        cercanas: ["belgrano-y-nunez", "recoleta"]
      },
      {
        slug: "belgrano-y-nunez",
        nombre: "Belgrano y N\xFA\xF1ez",
        confirmada: true,
        foto: "/images/tv-sobre-panel-de-madera.jpg",
        linea: "Instalaci\xF3n de soportes de TV",
        localidades: ["Belgrano", "N\xFA\xF1ez", "Colegiales", "Saavedra"],
        cercanas: ["palermo", "villa-urquiza"]
      },
      {
        slug: "recoleta",
        nombre: "Recoleta y Barrio Norte",
        confirmada: true,
        foto: "/images/tv-instalado-soporte-pared.jpg",
        linea: "Instalaci\xF3n de soportes de TV",
        localidades: ["Recoleta", "Barrio Norte", "Retiro"],
        cercanas: ["palermo"]
      },
      {
        slug: "caballito",
        nombre: "Caballito y Almagro",
        confirmada: true,
        foto: "/images/tv-marco-madera-en-pared.jpg",
        linea: "Instalaci\xF3n de soportes de TV",
        localidades: ["Caballito", "Almagro", "Villa Crespo"],
        cercanas: ["palermo"]
      },
      {
        slug: "villa-urquiza",
        nombre: "Villa Urquiza",
        confirmada: true,
        foto: "/images/tv-en-pared-nivel-laser.jpg",
        linea: "Instalaci\xF3n de soportes de TV",
        localidades: ["Villa Urquiza", "Villa Devoto", "Coghlan"],
        cercanas: ["belgrano-y-nunez"]
      },
      {
        slug: "olivos",
        nombre: "Olivos",
        confirmada: true,
        foto: "/images/tv-en-pared-nivel-laser.jpg",
        linea: "Instalaci\xF3n de soportes de TV",
        localidades: ["Olivos", "La Lucila"],
        cercanas: ["san-isidro"]
      },
      {
        slug: "san-isidro",
        nombre: "San Isidro y Mart\xEDnez",
        confirmada: true,
        foto: "/images/soporte-articulado-tv-pared.jpg",
        linea: "Instalaci\xF3n de soportes de TV",
        localidades: ["San Isidro", "Mart\xEDnez", "Acassuso", "Beccar"],
        cercanas: ["olivos", "tigre-y-nordelta"]
      },
      {
        slug: "tigre-y-nordelta",
        nombre: "Tigre y Nordelta",
        confirmada: true,
        foto: "/images/soporte-movil-brazo-extendido.jpg",
        linea: "Instalaci\xF3n de soportes de TV",
        localidades: ["Tigre", "Nordelta", "San Fernando"],
        cercanas: ["san-isidro", "escobar-y-cardales"]
      },
      {
        slug: "escobar-y-cardales",
        nombre: "Escobar y Cardales",
        confirmada: true,
        foto: "/images/soporte-movil-doble-brazo.jpg",
        linea: "Instalaci\xF3n de soportes de TV",
        localidades: ["Escobar", "Los Cardales"],
        cercanas: ["tigre-y-nordelta"]
      }
    ],
    zonasTitulo: "Instalamos en CABA <em>y zona norte</em>",
    zonasLead: "Toda la Ciudad y el corredor norte, de Olivos a Cardales.",
    galeria: [
      "/images/soporte-movil-tv-nivel-laser.jpg",
      "/images/tv-instalado-soporte-pared.jpg",
      "/images/tv-en-pared-nivel-laser.jpg",
      "/images/tv-grande-living.jpg",
      "/images/tv-marco-madera-en-pared.jpg",
      "/images/soporte-movil-brazo-extendido.jpg",
      "/images/soporte-articulado-tv-pared.jpg",
      "/images/soporte-fijo-tv-nivelado.jpg",
      "/images/tv-sobre-panel-de-madera.jpg",
      "/images/soporte-movil-doble-brazo.jpg",
      "/images/soporte-de-techo-tv-plegado.jpg",
      "/images/soporte-de-techo-tv-living.jpg",
      "/images/soporte-de-techo-hormigon.jpg"
    ],
    fotosAlt: {
      "/images/soporte-movil-tv-nivel-laser.jpg": "Soporte m\xF3vil amurado con l\xEDnea de nivel l\xE1ser",
      "/images/tv-instalado-soporte-pared.jpg": "Televisor instalado en la pared sobre un mueble",
      "/images/tv-en-pared-nivel-laser.jpg": "Televisor en la pared junto al nivel l\xE1ser",
      "/images/tv-grande-living.jpg": "Televisor grande instalado en un living",
      "/images/tv-marco-madera-en-pared.jpg": "Televisor con marco de madera en la pared",
      "/images/soporte-movil-brazo-extendido.jpg": "Soporte m\xF3vil con el brazo extendido",
      "/images/soporte-articulado-tv-pared.jpg": "Soporte articulado amurado antes de colgar el televisor",
      "/images/soporte-fijo-tv-nivelado.jpg": "Soporte fijo nivelado con l\xE1ser sobre un panel",
      "/images/tv-sobre-panel-de-madera.jpg": "Televisor instalado sobre un panel de madera",
      "/images/soporte-movil-doble-brazo.jpg": "Soporte m\xF3vil de doble brazo amurado",
      "/images/soporte-de-techo-tv-plegado.jpg": "Televisor colgado del techo con soporte plegable",
      "/images/soporte-de-techo-tv-living.jpg": "Televisor instalado con soporte de techo en un living",
      "/images/soporte-de-techo-hormigon.jpg": "Soporte de techo amurado a un techo de hormig\xF3n"
    },
    resenas: [],
    faqInicio: [
      [
        "\xBFEn qu\xE9 paredes instalan?",
        "En ladrillo com\xFAn, ladrillo hueco, hormig\xF3n y Durlock. El anclaje se elige seg\xFAn la pared."
      ],
      ["\xBFDe qu\xE9 tama\xF1o pueden ser los televisores?", "Instalamos televisores de 43 a 115 pulgadas."],
      [
        "\xBFCu\xE1nto sale la instalaci\xF3n?",
        "Depende del televisor, la pared y la zona. Escribinos por WhatsApp y te pasamos el precio."
      ],
      [
        "\xBFHacen la parte el\xE9ctrica?",
        "S\xED, la de la TV: si el tomacorriente molesta, lo resolvemos. No hacemos otros trabajos el\xE9ctricos."
      ],
      ["\xBFDan factura?", "S\xED, emitimos factura C electr\xF3nica."]
    ],
    faqZona: [
      [
        "\xBFQu\xE9 soportes instalan en {zona}?",
        "Fijos, m\xF3viles, de techo y autom\xE1ticos, para televisores de 43 a 115 pulgadas."
      ],
      [
        "\xBFEn qu\xE9 paredes instalan en {zona}?",
        "En ladrillo com\xFAn, ladrillo hueco, hormig\xF3n y Durlock."
      ]
    ]
  };

  // src/sitio/iconos.ts
  var IC = {
    arr: '<svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3Z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/></svg>',
    ruler: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="8" width="20" height="8" rx="1.5"/><path d="M6 8v3M10 8v4M14 8v3M18 8v4"/></svg>',
    drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/></svg>',
    hand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 13V5a1.5 1.5 0 0 1 3 0v6M11 10V4a1.5 1.5 0 0 1 3 0v6M14 10V5.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7 6 6 0 0 1-5-3l-2.5-4.5a1.5 1.5 0 0 1 2.6-1.5L8 14"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    tool: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>'
  };

  // src/sitio/bloques.ts
  var N = SITIO.negocio;
  var T = SITIO.textos;
  var WA = N.whatsapp;

  // src/sitio/crm.ts
  function enviarPresupuesto(datos) {
    void datos;
  }
  function enviarComentario(datos) {
    void datos;
  }

  // src/sitio/runtime.ts
  var GOOGLE_REVIEW = SITIO.negocio.resenaGoogle;
  var started = false;
  var go = null;
  var gal = [];
  var gi = 0;
  var io = null;
  var ticking = false;
  var sx = null;
  var lastKey = null;
  function reduce() {
    return matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  function $(s, c) {
    return (c || document).querySelector(s);
  }
  function $$(s, c) {
    return [].slice.call((c || document).querySelectorAll(s));
  }
  function once(el2, k) {
    if (el2.dataset["b" + k]) return false;
    el2.dataset["b" + k] = "1";
    return true;
  }
  function goQuote() {
    var f = $(".hero-form") || $("#contacto .form-card") || $("[data-form]");
    if (!f) {
      if (go) go("/");
      setTimeout(goQuote, 400);
      return;
    }
    f.scrollIntoView({ behavior: reduce() ? "auto" : "smooth", block: "center" });
    setTimeout(function() {
      var i = $("input", f);
      if (i) i.focus({ preventScroll: true });
    }, 600);
  }
  function show(i) {
    var li = $("#lbImg");
    if (!li || !gal.length) return;
    gi = (i + gal.length) % gal.length;
    li.src = gal[gi].src;
    li.alt = gal[gi].alt;
    li.style.animation = "none";
    li.offsetWidth;
    li.style.animation = "";
    $("#lbCount").textContent = gi + 1 + " / " + gal.length;
  }
  function lbOpen() {
    var lb = $("#lb");
    return lb && !lb.hidden;
  }
  function lbClose() {
    var lb = $("#lb");
    if (lb) lb.hidden = true;
  }
  var pxCargada = false;
  function bindParallax(app) {
    var els = $$("img-auto-parallax", app);
    if (!els.length) return;
    if (reduce()) {
      els.forEach(function(el2) {
        el2.setAttribute("disabled", "");
      });
      return;
    }
    if (pxCargada || customElements.get("img-auto-parallax")) return;
    pxCargada = true;
    import("img-auto-parallax/define").catch(function() {
    });
  }
  function onScroll() {
    var prog = $("#progress"), mbar = $("#mbar");
    var y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    if (prog) prog.style.setProperty("--p", h > 0 ? (y / h).toFixed(4) : 0);
    var top = $("header.top");
    if (top) top.classList.toggle("scrolled", y > 8);
    var hb = $(".hero-bg");
    if (hb && !reduce() && y < innerHeight * 1.2)
      hb.style.setProperty("--py", (y * 0.25).toFixed(1) + "px");
    var on = y > innerHeight * 0.6;
    if (mbar) mbar.classList.toggle("show", on);
    document.body.classList.toggle("mbar-on", on && innerWidth <= 760);
    ticking = false;
  }
  function splitTitle(h) {
    if (!h || !once(h, "split")) return;
    var i = 0;
    (function walk(n) {
      [].slice.call(n.childNodes).forEach(function(c) {
        if (c.nodeType === 3) {
          var frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function(t) {
            if (!t) return;
            if (/^\s+$/.test(t)) return frag.appendChild(document.createTextNode(t));
            var w = document.createElement("span"), s = document.createElement("span");
            w.className = "w";
            s.style.setProperty("--i", i++);
            s.textContent = t;
            w.appendChild(s);
            frag.appendChild(w);
          });
          n.replaceChild(frag, c);
        } else if (c.nodeType === 1) walk(c);
      });
    })(h);
    h.classList.add("split");
  }
  function countUp(els) {
    els.forEach(function(b) {
      if (!once(b, "count")) return;
      var m = b.textContent.match(/^(\D*)(\d+)(.*)$/);
      if (!m) return;
      var to = +m[2], t0 = null, dur = 1400;
      b.textContent = m[1] + "0" + m[3];
      setTimeout(function() {
        requestAnimationFrame(function step(t) {
          if (t0 === null) t0 = t;
          var k = Math.min(1, (t - t0) / dur);
          b.textContent = m[1] + Math.round(to * (1 - Math.pow(1 - k, 3))) + m[3];
          if (k < 1) requestAnimationFrame(step);
        });
      }, 900);
    });
  }
  function internal(a, e) {
    if (!a || a.target || a.hasAttribute("download") || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button)
      return false;
    var href = a.getAttribute("href");
    return href && href.charAt(0) === "/" && href.indexOf("/images/") !== 0 && !/\.[a-z0-9]+$/i.test(href);
  }
  function initSite(navigate) {
    go = navigate;
    if (started) return;
    started = true;
    function setHdr() {
      var tb = $(".topbar"), hd = $("header.top");
      var v = (tb && tb.offsetHeight ? tb.offsetHeight : 0) + (hd ? hd.offsetHeight : 0);
      document.documentElement.style.setProperty("--hdr", v + "px");
    }
    setHdr();
    addEventListener("resize", setHdr);
    setTimeout(function() {
      var pop = $("#waPop"), visto = null;
      try {
        visto = sessionStorage.getItem("waPop");
      } catch (e) {
      }
      if (!pop || visto || document.body.className === "page-calificanos") return;
      pop.hidden = false;
      requestAnimationFrame(function() {
        pop.classList.add("in");
      });
    }, 3e3);
    document.addEventListener("click", function(e) {
      if (!e.target.closest || !e.target.closest("#waX, #waPop a")) return;
      var pop = $("#waPop");
      if (pop) {
        pop.classList.remove("in");
        setTimeout(function() {
          pop.hidden = true;
        }, 350);
      }
      try {
        sessionStorage.setItem("waPop", "1");
      } catch (e2) {
      }
    });
    document.addEventListener("click", function(e) {
      var t = e.target;
      var q = t.closest("[data-quote]");
      if (q) {
        e.preventDefault();
        var d = $("#drawer");
        if (d) d.hidden = true;
        goQuote();
        return;
      }
      var c = t.closest("[data-contact]");
      if (c) {
        e.preventDefault();
        var el2 = $("#contacto");
        if (el2) el2.scrollIntoView({ behavior: reduce() ? "auto" : "smooth" });
        return;
      }
      if (t.closest("#burger")) {
        $("#drawer").hidden = false;
        return;
      }
      if (t.closest("#dClose")) {
        $("#drawer").hidden = true;
        return;
      }
      if (t.closest("#lbClose")) {
        lbClose();
        return;
      }
      if (t.closest("#lbPrev")) {
        show(gi - 1);
        return;
      }
      if (t.closest("#lbNext")) {
        show(gi + 1);
        return;
      }
      if (t.id === "lb") {
        lbClose();
        return;
      }
      var g = t.closest("[data-gal] button, [data-gal] img");
      if (g) {
        var im = g.tagName === "IMG" ? g : $("img", g), i = gal.indexOf(im);
        if (i > -1) {
          show(i);
          $("#lb").hidden = false;
        }
        return;
      }
      var a = t.closest("a");
      if (a && $("#drawer") && $("#drawer").contains(a)) $("#drawer").hidden = true;
      if (internal(a, e) && go) {
        e.preventDefault();
        go(a.getAttribute("href"));
      }
    });
    document.addEventListener("keydown", function(e) {
      if (e.key === "Escape") {
        lbClose();
        var d = $("#drawer");
        if (d) d.hidden = true;
      }
      if (lbOpen() && e.key === "ArrowRight") show(gi + 1);
      if (lbOpen() && e.key === "ArrowLeft") show(gi - 1);
    });
    document.addEventListener(
      "touchstart",
      function(e) {
        if (lbOpen()) sx = e.touches[0].clientX;
      },
      { passive: true }
    );
    document.addEventListener("touchend", function(e) {
      if (sx === null || !lbOpen()) return;
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 40) show(gi + (dx < 0 ? 1 : -1));
      sx = null;
    });
    addEventListener(
      "scroll",
      function() {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(onScroll);
        }
      },
      { passive: true }
    );
  }
  function bindPage(key) {
    var app = $("#app");
    if (!app) return;
    document.body.className = "page-" + key;
    if (lastKey !== null && lastKey !== key && !location.hash) scrollTo(0, 0);
    lastKey = key;
    if (!reduce()) {
      splitTitle($(".hero h1", app));
      countUp($$(".hero-stats b", app));
    }
    bindParallax(app);
    if (io) io.disconnect();
    if (!reduce() && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        function(es) {
          es.forEach(function(e) {
            if (e.isIntersecting) {
              e.target.classList.remove("pending");
              io.unobserve(e.target);
            }
          });
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
      );
      $$(".rv", app).forEach(function(el2) {
        if (el2.getBoundingClientRect().top > innerHeight) {
          el2.classList.add("pending");
          io.observe(el2);
        }
      });
    }
    if ($(".lc_reviews_widget", app) && !$("#lc-reviews-js")) {
      var sc = document.createElement("script");
      sc.id = "lc-reviews-js";
      sc.src = "https://reputationhub.site/reputation/assets/review-widget.js";
      document.body.appendChild(sc);
    }
    $$("[data-form]", app).forEach(function(card) {
      var f = $("form", card);
      if (!once(f, "f")) return;
      f.addEventListener("submit", function(e) {
        e.preventDefault();
        var n = f.elements.n.value.trim(), t = f.elements.t.value.trim();
        f.elements.n.parentNode.classList.toggle("err", !n);
        f.elements.t.parentNode.classList.toggle("err", !t);
        if (!n || !t) {
          (n ? f.elements.t : f.elements.n).focus();
          return;
        }
        var s = f.elements.s.value, z = f.elements.z.value.trim(), m = f.elements.m.value.trim();
        try {
          enviarPresupuesto({ nombre: n, telefono: t, servicio: s, localidad: z, mensaje: m });
        } catch (err) {
        }
        var txt = SITIO.textos.whatsappHola + ", soy " + n + ". Quiero presupuesto: " + s + (z ? " en " + z : "") + "." + (m ? " " + m : "");
        $(".tn", card).textContent = n.split(" ")[0];
        $(".tw", card).href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(txt);
        $(".fv", card).hidden = true;
        $(".thanks", card).hidden = false;
      });
    });
    $$("[data-ba]", app).forEach(function(ba) {
      var r = $("input", ba);
      if (once(r, "ba"))
        r.addEventListener("input", function() {
          ba.style.setProperty("--x", r.value + "%");
        });
    });
    $$(".rev", app).forEach(function(w) {
      $$(".rev-opt", w).forEach(function(b) {
        if (!once(b, "r")) return;
        b.addEventListener("click", function() {
          $$(".rev-opt", w).forEach(function(o) {
            o.setAttribute("aria-pressed", o === b);
          });
          $$(".rev-stage img", w).forEach(function(i) {
            i.classList.toggle("on", i.dataset.k === b.dataset.k);
          });
          $(".rn", w).textContent = $("b", b).textContent;
        });
      });
    });
    $$("[data-conf]", app).forEach(function(w) {
      if (!once(w, "c")) return;
      var tipos = JSON.parse(w.dataset.tipos || "[]"), servicios = JSON.parse(w.dataset.servicios || "[]");
      var st = {
        tipo: tipos[0],
        rev: $('[data-group="rev"] .chip[aria-pressed="true"]', w).dataset.v,
        extras: $$('[data-group="extras"] .chip[aria-pressed="true"]', w).map(function(o) {
          return o.dataset.v;
        })
      }, ci = $(".ci", w);
      $$(".chips", w).forEach(function(g) {
        var key2 = g.dataset.group, single = g.hasAttribute("data-single");
        $$(".chip", g).forEach(function(c) {
          c.addEventListener("click", function() {
            if (single) {
              $$(".chip", g).forEach(function(o) {
                o.setAttribute("aria-pressed", o === c);
              });
              st[key2] = c.dataset.v;
              if (c.dataset.img) {
                ci.style.opacity = 0;
                setTimeout(function() {
                  ci.src = c.dataset.img;
                  ci.style.opacity = 1;
                }, 200);
              }
            } else {
              c.setAttribute("aria-pressed", c.getAttribute("aria-pressed") !== "true");
              st.extras = $$('.chip[aria-pressed="true"]', g).map(function(o) {
                return o.dataset.v;
              });
            }
            $(".s-tipo", w).textContent = st.tipo;
            $(".s-rev", w).textContent = st.rev;
            $(".s-ext", w).textContent = st.extras.length ? st.extras.join(", ") : "Sin extras";
          });
        });
      });
      $("[data-conf-go]", w).addEventListener("click", function(e) {
        e.preventDefault();
        var f = $(".hero-form form");
        if (f) {
          f.elements.s.value = servicios[tipos.indexOf(st.tipo)] || f.elements.s.value;
          f.elements.m.value = "Me interesa: " + st.tipo.toLowerCase() + " con " + st.rev.toLowerCase() + (st.extras.length ? " y " + st.extras.join(", ").toLowerCase() : "") + ".";
        }
        goQuote();
      });
    });
    gal = $$("[data-gal] img", app);
    var rate = $("#rate");
    if (rate && once(rate, "rate")) bindRate(rate);
    onScroll();
  }
  function bindRate(card) {
    var btns = $$(".stars-in button", card), hint = $("#rateHint"), step = $("#rateStep"), chosen = 0;
    var labels = ["", "Muy mala", "Mala", "Regular", "Buena", "Excelente"];
    function paint(n) {
      btns.forEach(function(b) {
        b.classList.toggle("lit", +b.dataset.n <= n);
      });
      hint.textContent = n ? labels[n] : " ";
    }
    btns.forEach(function(b) {
      b.addEventListener("mouseenter", function() {
        paint(+b.dataset.n);
      });
      b.addEventListener("mouseleave", function() {
        paint(chosen);
      });
      b.addEventListener("click", function() {
        chosen = +b.dataset.n;
        paint(chosen);
        btns.forEach(function(o) {
          o.setAttribute("aria-checked", o === b);
        });
        if (chosen >= 4 && GOOGLE_REVIEW) {
          var framed = false;
          try {
            framed = window.top !== window.self;
          } catch (err) {
            framed = true;
          }
          step.innerHTML = '<div class="rate-step"><p><b style="color:var(--ink)">\xA1Gracias! Nos alegra un mont\xF3n.</b><br>' + (framed ? "Dejanos tu rese\xF1a en Google, as\xED otras familias nos encuentran." : "Te llevamos a Google para que dejes tu rese\xF1a\u2026") + "</p>" + (framed ? "" : '<div class="bar"><i id="rbar"></i></div>') + '<a class="btn btn-sol" href="' + GOOGLE_REVIEW + '" target="_blank" rel="noopener">Dejar mi rese\xF1a en Google ' + IC.arr + "</a></div>";
          if (!framed) {
            requestAnimationFrame(function() {
              var bar = $("#rbar");
              if (bar) bar.style.width = "100%";
            });
            setTimeout(function() {
              location.href = GOOGLE_REVIEW;
            }, 1700);
          }
        } else {
          step.innerHTML = '<form class="rate-step" id="fb"><p>Lamentamos que no haya sido lo que esperabas. Contanos qu\xE9 pas\xF3: lo lee directamente el due\xF1o y te contactamos para resolverlo.</p><div class="field"><textarea id="fb-m" placeholder=" " rows="4"></textarea><label for="fb-m">\xBFQu\xE9 podemos mejorar?</label></div><div class="fgrid" style="margin-top:0"><div class="field"><input id="fb-n" placeholder=" "><label for="fb-n">Nombre</label></div><div class="field"><input id="fb-t" type="tel" placeholder=" "><label for="fb-t">Tel\xE9fono (opcional)</label></div></div><button class="btn btn-sol" type="submit">Enviar comentario</button></form>';
          $("#fb").addEventListener("submit", function(e) {
            e.preventDefault();
            try {
              enviarComentario({
                estrellas: chosen,
                nombre: $("#fb-n").value.trim(),
                telefono: $("#fb-t").value.trim(),
                mensaje: $("#fb-m").value.trim()
              });
            } catch (err) {
            }
            step.innerHTML = '<div class="rate-step thanks"><div class="check"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><p><b style="color:var(--ink)">Gracias por contarnos.</b><br>Nos vamos a comunicar con vos.</p></div>';
          });
        }
      });
    });
  }

  // _vp.ts
  var el = document.querySelector("[data-vp]");
  initSite((to) => {
    location.href = to.indexOf("/protv-vista-previa") === 0 ? to : "/protv-vista-previa" + to;
  });
  bindPage(el.dataset.vp);
})();
