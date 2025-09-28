import {
  MOVIE_NOW_PLAYING,
  MOVIE_POPULAR,
  MOVIE_TOP_RATED,
  MOVIE_UPCOMING,
} from "./env.js";

const setupNavigation = () => {
  const navItems = document.querySelectorAll('nav ul li');
  
  const urls = [
    MOVIE_NOW_PLAYING,
    MOVIE_POPULAR, 
    MOVIE_TOP_RATED,
    MOVIE_UPCOMING
  ];
  
  navItems.forEach((item, index) => {
    if (urls[index]) {
      item.setAttribute('data-url', urls[index]);
    }
  });
};

document.addEventListener('DOMContentLoaded', setupNavigation);