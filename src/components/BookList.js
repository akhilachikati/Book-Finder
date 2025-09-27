import React from "react";
import BookCard from "./BookCard";

function BookList({ books, onToggleFavorite, favorites }) {
  return (
    <div className="book-list">
      {books.length === 0 ? (
        <p>No books found. Try searching!</p>
      ) : (
        books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onToggleFavorite={onToggleFavorite}
            isFavorite={favorites.some((fav) => fav.id === book.id)}
          />
        ))
      )}
    </div>
  );
}

export default BookList;
