import React from "react";
import MovieCard from "./components/MovieCard";
import "./index.css";

export default function App() {
  const movies = [
    {
      title: "Inception",
      genre: "Sci-Fi / Thriller",
      why: "A mind-bending story with stunning visuals and emotional depth."
    },
    {
      title: "The Shawshank Redemption",
      genre: "Drama",
      why: "A timeless story of hope, friendship, and perseverance."
    },
    {
      title: "The Grand Budapest Hotel",
      genre: "Comedy / Drama",
      why: "Beautiful visuals, unique storytelling, and charming characters."
    },
    {
      title: "Mad Max: Fury Road",
      genre: "Action",
      why: "Incredible stunts, nonstop energy, and brilliant cinematography."
    }
  ];

  return (
    <div className="container">
      <header className="header">
        <h1>My Favorite Movies</h1>
        <p className="subtitle">Movies That Inspired Me</p>
      </header>

      <section className="intro">
        <p>
          I love watching movies that take me into new worlds and tell powerful
          stories. My favorite genres include sci-fi, drama, and action-packed
          adventures. I enjoy films with strong characters, creative direction,
          and emotional depth.
        </p>
      </section>

      <section className="movies-section">
        <h2>Top Movie Picks</h2>
        <div className="movie-grid">
          {movies.map((movie, index) => (
            <MovieCard key={index} movie={movie} />
          ))}
        </div>
      </section>

      <section className="preferences">
        <h2>My Movie Preferences</h2>
        <ul>
          <li><strong>Favorite genres:</strong> Sci-Fi, Drama, Action</li>
          <li><strong>Favorite director:</strong> Christopher Nolan</li>
          <li><strong>Watching habit:</strong> Weekly movie nights</li>
        </ul>
      </section>
    </div>
  );
}
