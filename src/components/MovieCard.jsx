import React from "react";

export default function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <h3>{movie.title}</h3>
      <p className="genre">{movie.genre}</p>
      <p>{movie.why}</p>
    </div>
  );
}
