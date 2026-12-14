import proy1 from "../assets/imgProjects/screenshotLight.webp";
import proy2 from "../assets/imgProjects/backgrounds.webp";
import contrastExtension from "../assets/imgProjects/extension.webp";
import menudoevento from "../assets/imgProjects/menudoevento.webp"

export const projects = [
  {
    title: "Menudo Evento",
    description:
      "Web en WordPress para una empresa ficticia de alquiler de material para eventos en Málaga, diseñada y optimizada desde cero para posicionar en Google. Proyecto de la asignatura de SEO de 2.º DAW.",
    listItems: [
      "Keyword research y arquitectura de 29 URLs: categorías, landings por evento y por zona, y 11 guías de blog",
      "29/29 páginas indexadas y todas en verde en Rank Math",
      "Guías en el top 10 de Google en menos de un mes, con dominio nuevo y sin enlaces externos",
      "Decisiones basadas en Search Console: canibalización, landings por municipio y mejora del CTR",
    ],
    img: menudoevento,
    pills: ["wordpress", "seo", "rank math", "search console"],
    links: [{ label: "Ver web ->", url: "https://menudoevento.com" }],
  },
  {
    title: "Mi Biblioteca Personal",
    description:
      "Gestor de libros de escritorio en Java Swing. Cataloga tu biblioteca, busca libros con una API externa y organiza por categorías con tema claro/oscuro.",
    listItems: [
      "Integración con Google Books API",
      "Caché local de portadas",
      "Arquitectura en capas",
    ],
    img: proy1,
    pills: ["java", "swing", "api rest"],
    links: [{ label: "Repositorio ->", url: "https://github.com/itsnazaretdev/miBibliotecaApp" }],
  },
  {
    title: "Contrast Checker",
    description:
      "Extensión para Visual Studio Code que permite comprobar al instante el contraste entre colores y verificar su cumplimiento con los criterios de accesibilidad WCAG 2.1.",
    listItems: [
      "Soporte para colores HEX, RGB y HSL",
      "Informe de cumplimiento AA y AAA para texto normal y grande",
      "Resultados directamente en el panel Output de VS Code",
    ],
    img: contrastExtension,
    pills: ["javascript", "wcag", "accessibility"],
    links: [{ label: "Repositorio ->", url: "https://github.com/itsnazaretdev/contrastExtension" }],
  },
  {
    title: "Collectable Colors",
    description:
      "Galería de fondos CSS y Tailwind listos para copiar y usar, con vista previa en web simulada y variantes claro/oscuro para cada uno.",
    listItems: [
      "Fondos en CSS puro y como utilidad de Tailwind",
      "Vista previa en un layout completo",
      "Variantes light y dark pensadas como opuestos para un tema completo",
    ],
    img: proy2,
    pills: ["astro", "tailwindcss", "css"],
    links: [
      { label: "Ver web ->", url: "https://collectable-colors.vercel.app/" },
      { label: "Repositorio ->", url: "https://github.com/itsnazaretdev/collectable-colors" },
    ],
  },
];
