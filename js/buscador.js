// ===== Buscador de vinilos con Alpine.js =====
// Busca SOLO ediciones en vinilo. Estados: cargando, resultado y error.
//
// - Si TOKEN_DISCOGS tiene un token, usa Discogs: es la base de datos de vinilos
//   más completa (aparecen casi todas las ediciones, también las menos conocidas).
// - Si está vacío, usa MusicBrainz, que no necesita clave pero tiene menos ediciones.
//
// Token gratuito: crea una cuenta en discogs.com > Settings > Developers > "Generate new token".

const TOKEN_DISCOGS = "";

function buscadorVinilos() {
  return {
    texto: "",
    cargando: false,
    error: "",
    vinilos: [],
    total: 0,
    pagina: 0,
    porPagina: 24,
    sugerencias: ["Diego 900", "Billie Eilish", "Jeff Buckley", "Elliott Smith", "Phoebe Bridgers", "Ralphie Choo"],

    // Si se llega desde el buscador de la cabecera (catalogo.html?q=...), se busca directamente
    init() {
      let parametros = new URLSearchParams(window.location.search);
      let q = parametros.get("q");
      if (q) {
        this.texto = q;
        this.buscar();
      }
    },

    buscarSugerencia(nombre) {
      this.texto = nombre;
      this.buscar();
    },

    buscar() {
      this.pagina = 0;
      this.vinilos = [];
      this.pedir();
    },

    cargarMas() {
      this.pagina = this.pagina + 1;
      this.pedir();
    },

    pedir() {
      // Se quitan las comillas para no romper la consulta
      let limpio = this.texto.trim().replaceAll('"', "");

      if (limpio === "") {
        this.error = "Escribe un artista o un disco para buscar.";
        return;
      }

      this.cargando = true;
      this.error = "";

      let url;
      if (TOKEN_DISCOGS !== "") {
        url = "https://api.discogs.com/database/search?type=release&format=Vinyl" +
              "&per_page=" + this.porPagina +
              "&page=" + (this.pagina + 1) +
              "&q=" + encodeURIComponent(limpio) +
              "&token=" + TOKEN_DISCOGS;
      } else {
        // Se busca por título o por artista, y solo en los formatos de vinilo
        let consulta = '(release:"' + limpio + '" OR artist:"' + limpio + '") AND ' +
                       '(format:"Vinyl" OR format:"12\\" Vinyl" OR format:"7\\" Vinyl" OR format:"10\\" Vinyl")';
        url = "https://musicbrainz.org/ws/2/release/?fmt=json" +
              "&limit=" + this.porPagina +
              "&offset=" + (this.pagina * this.porPagina) +
              "&query=" + encodeURIComponent(consulta);
      }

      fetch(url)
        .then((respuesta) => {
          if (!respuesta.ok) {
            throw new Error("Error " + respuesta.status);
          }
          return respuesta.json();
        })
        .then((datos) => {
          if (TOKEN_DISCOGS !== "") {
            this.total = datos.pagination.items;
            for (let i = 0; i < datos.results.length; i++) {
              this.vinilos.push(this.prepararDiscogs(datos.results[i]));
            }
          } else {
            this.total = datos.count;
            for (let i = 0; i < datos.releases.length; i++) {
              this.vinilos.push(this.preparar(datos.releases[i]));
            }
          }
          if (this.vinilos.length === 0) {
            this.error = "No hay ningún vinilo de «" + limpio + "» en el catálogo. Prueba con otro nombre.";
          }
        })
        .catch(() => {
          this.error = "No se ha podido conectar con el catálogo. Espera unos segundos y vuelve a intentarlo.";
        })
        .finally(() => {
          this.cargando = false;
        });
    },

    // Datos de un resultado de Discogs (el título viene como "Artista - Disco")
    prepararDiscogs(disco) {
      let partes = disco.title.split(" - ");
      let artista = partes[0];
      let titulo = disco.title;
      if (partes.length > 1) {
        titulo = partes.slice(1).join(" - ");
      }

      return {
        id: disco.id,
        titulo: titulo,
        artista: artista,
        sello: disco.label && disco.label.length > 0 ? disco.label[0] : "Sello desconocido",
        formato: disco.format ? disco.format.join(", ") : "Vinilo",
        anio: disco.year || "s. f.",
        pais: disco.country || "—",
        portada: disco.cover_image || "img/sin-portada.svg",
        enlace: "https://www.discogs.com" + disco.uri
      };
    },

    // Datos de un resultado de MusicBrainz que se muestran en la tarjeta
    preparar(disco) {
      let artista = "Artista desconocido";
      if (disco["artist-credit"] && disco["artist-credit"].length > 0) {
        artista = disco["artist-credit"][0].name;
      }

      let sello = "Sello desconocido";
      if (disco["label-info"] && disco["label-info"].length > 0 && disco["label-info"][0].label) {
        sello = disco["label-info"][0].label.name;
      }

      let formato = "Vinilo";
      if (disco.media && disco.media.length > 0 && disco.media[0].format) {
        formato = disco.media[0].format;
        if (disco.media.length > 1) {
          formato = disco.media.length + " × " + formato;
        }
      }

      let anio = "s. f.";
      if (disco.date) {
        anio = disco.date.substring(0, 4);
      }

      return {
        id: disco.id,
        titulo: disco.title,
        artista: artista,
        sello: sello,
        formato: formato,
        anio: anio,
        pais: disco.country || "—",
        portada: "https://coverartarchive.org/release/" + disco.id + "/front-250",
        enlace: "https://musicbrainz.org/release/" + disco.id
      };
    }
  };
}
