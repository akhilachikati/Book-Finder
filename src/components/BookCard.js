import React from "react";

function BookCard({ book, onToggleFavorite, isFavorite }) {
  const info = book.volumeInfo;

  return (
    <div className="book-card">
      <img
        src={info.imageLinks?.thumbnail || "https://via.placeholder.com/150"}
        alt={info.title}
      />
      <h3>{info.title}</h3>
      <p>👤 {info.authors?.join(", ") || "Unknown Author"}</p>
      <p>📅 {info.publishedDate || "N/A"}</p>
      <button onClick={() => onToggleFavorite(book)}>
        {isFavorite ? "❤️ Remove Favorite" : "🤍 Add Favorite"}
      </button>
    </div>
  );
}

export default BookCard;
