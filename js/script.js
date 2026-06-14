"use strict";

const movieDB = {
  movies: [
    "Логан",
    "Лига справедливости",
    "Ла-ла лэнд",
    "Одержимость",
    "Скотт Пилигрим против...",
  ],
};

const adv = document.querySelectorAll(".promo__adv img"),
  poster = document.querySelector(".promo__bg"),
  genre = poster.querySelector(".promo__genre"),
  movieList = document.querySelector(".promo__interactive-list");

adv.forEach((img) => img.remove());

genre.textContent = "драма";

poster.style.backgroundImage = 'url("img/bg.jpg")';

movieList.textContent = "";

movieDB.movies.sort();

movieDB.movies.forEach(
  (film, index) =>
    (movieList.innerHTML += `<li class="promo__interactive-item">${index + 1}. ${film}
                            <div class="delete"></div>
                        </li>`),
);
