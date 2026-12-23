/* =========================================================
   RollForge Games — Datos de los juegos
   -----------------------------------------------------------
   Para añadir un juego nuevo, copia un objeto del array y
   rellena sus datos. Si aún no tienes la imagen, deja
   "image: null" y se mostrará un placeholder automáticamente.
   ========================================================= */

const GAMES = [
  {
    id: "rollstories",
    name: "RollStories",
    image: null, // Mostrar nombre con tipografía personalizada
    link: "https://rollforgegames.github.io/rollstories/", // TODO: sustituir por el enlace real al juego
    summary: {
      es: "Cortas historias de rol donde podrás experimentar la experiencia en un simple sistema, donde la toma de decisones y el resultado de los dados determinarán el rumbo de la historia. ¡Explora, decide y diviértete!",
      en: "Short role-playing stories where you can experience the adventure in a simple system, where decision-making and dice rolls will determine the course of the story. Explore, decide, and have fun!",
      ru: "Короткие ролевые истории, где вы сможете испытать приключение в простой системе, где принятие решений и броски кубиков определяют ход истории. Исследуйте, принимайте решения и получайте удовольствие!"
    }
  },
{
  id: "oca-borracha",
  name: "La Oca Borracha",
  image: null,
  link: null,
  summary: {
    es: "El clásico juego de la oca para 2 a 8 jugadores, con tablero de 63 casillas, dado y retos para beber según la casilla en la que caigas.",
    en: "The classic goose board game for 2 to 8 players, with a 63-square board, dice and drinking challenges depending on the square you land on.",
    ru: "Классическая игра «Гусь» для 2–8 игроков: поле из 63 клеток, кубик и задания на выпивку в зависимости от клетки, на которую вы попадёте."
  }
},
  // Añade más objetos aquí para más juegos:
  // {
  //   id: "otro-juego",
  //   name: "Otro Juego",
  //   image: "assets/games/otro-juego.jpg",
  //   link: "https://...",
  //   summary: { es: "...", en: "...", ru: "..." }
  // },
];
