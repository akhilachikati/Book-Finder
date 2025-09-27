import React from "react";
import BookCard from "./BookCard";

function Favorites({ favorites, onToggleFavorite }) {
  return (
    <div className="favorites">
      <h2>❤️ Your Favorites</h2>
      {favorites.length === 0 ? (
        <p>No favorites yet.</p>
      ) : (
        favorites.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onToggleFavorite={onToggleFavorite}
            isFavorite={true}
          />
        ))
      )}
    </div>
  );
}

export default Favorites;
