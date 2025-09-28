import {
  API_READ_ACCESS_TOKEN,
  API_KEY,
  MOVIE_NOW_PLAYING
} from "./env.js";

const fetchMovies = async (url) => {
  try {
    const response = await fetch(`${url}?api_key=${API_KEY}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${API_READ_ACCESS_TOKEN}`,
        "Content-Type": "application/json;charset=utf-8",
      },
    });

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await response.json();

    return data.results;
  } catch (error) {
    console.error("Error fetching movies:", error);
    return null;
  }
};

const displayMovies = async (url) => { 
  document.querySelector('#movie-list').innerHTML = '';
  
  const movies = await fetchMovies(url);

  if (!movies) return;

  const movieList = document.createDocumentFragment();

  movies.forEach((movie) => {
    const card = document.querySelector("#movie-card").content.cloneNode(true);

    card.querySelector("h2").innerText = movie?.title;

    const cover = card.querySelector("img");
    cover.setAttribute("src", `https://image.tmdb.org/t/p/w500${movie.poster_path}`);
    cover.setAttribute("alt", movie?.title);

    card.querySelector('.movie-description').innerText = movie.overview ?? '';

    card.querySelector('.original-title').innerText = movie.original_title ?? '';

    card.querySelector('.release-date').innerText = movie.release_date ?? '';

    movieList.appendChild(card);
  });

  document.querySelector('#movie-list').append(movieList);
};

const initNavigation = () => {
  const navItems = document.querySelectorAll('nav ul li');
  
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      navItems.forEach(navItem => navItem.classList.remove('active'));
      
      item.classList.add('active');
      
      const url = item.getAttribute('data-url');
      
      displayMovies(url);
    });
  });
};

const init = () => {
  initNavigation();
  const firstNavItem = document.querySelector('nav ul li');
  if (firstNavItem) {
    firstNavItem.classList.add('active');
  }
  displayMovies(MOVIE_NOW_PLAYING);
};

document.addEventListener('DOMContentLoaded', init);
