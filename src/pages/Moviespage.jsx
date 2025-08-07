import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../App.css';

function MoviesPage() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    axios.get('https://www.omdbapi.com/?s=kung+fu+panda&plot=full&apikey=d6efaeb9')
      .then(res => setMovies(res.data.Search || []));
  }, []);

  return (
    <div className="movies-page">
      {movies.map(movie => (
        <div className="movie-card" key={movie.imdbID}>
          <img src={movie.Poster} alt={movie.Title} />
          <h3>{movie.Title}</h3>
        </div>
      ))}
    </div>
  );
}

export default MoviesPage;
