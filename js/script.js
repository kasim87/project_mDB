"use strict";

document.addEventListener("DOMContentLoaded", () => {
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
    movieList = document.querySelector(".promo__interactive-list"),
    form = document.querySelector(".add"),
    addInput = document.querySelector(".adding__input"),
    checkbox = document.querySelector('[type="checkbox"]');

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let newFilm = addInput.value;
    const favorite = checkbox.checked;

    if (newFilm) {
      if (newFilm.length > 15) {
        newFilm = `${newFilm.substring(0, 15)}...`;
      }

      movieDB.movies.push(newFilm);
      sortArr(movieDB.movies);
      createMovieList(movieDB.movies, movieList);
    }

    if (favorite) {
      console.log("Добавляем любимый фильм");
    }

    e.target.reset();
  });

  const deleteAdv = (arr) => arr.forEach((img) => img.remove());

  const makeChanges = (post) => {
    genre.textContent = "драма";

    post.style.backgroundImage = 'url("img/bg.jpg")';
  };

  const sortArr = (arr) => {
    arr.sort();
  };

  const createMovieList = (arrDate, parent) => {
    parent.textContent = "";
    sortArr(arrDate);

    arrDate.forEach(
      (film, index) =>
        (parent.innerHTML += `<li class="promo__interactive-item">${index + 1}. ${film}
                            <div class="delete"></div>
                        </li>`),
    );

    document.querySelectorAll(".delete").forEach((btn, index) => {
      btn.addEventListener("click", () => {
        btn.parentElement.remove();
        movieDB.movies.splice(index, 1);

        createMovieList(arrDate, parent);
      });
    });
  };

  deleteAdv(adv);
  makeChanges(poster);
  createMovieList(movieDB.movies, movieList);
});
