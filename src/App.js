import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import BookList from "./components/BookList";
import Favorites from "./components/Favorites";
import "./App.css";

function App() {
  const [books, setBooks] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [query, setQuery] = useState("fiction"); // default query
  const [startIndex, setStartIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isShrunk, setIsShrunk] = useState(false); // 👈 header shrink state

  // ✅ Fetch books from Google Books API
  const fetchBooks = async (newQuery = query, loadMore = false) => {
    setIsLoading(true);
    setErrorMsg(""); // reset error message

    const url = `https://www.googleapis.com/books/v1/volumes?q=${newQuery}&startIndex=${
      loadMore ? startIndex : 0
    }&maxResults=12`;

    try {
      const res = await fetch(url);
      const data = await res.json();

      if (data.items && data.items.length > 0) {
        setBooks((prevBooks) =>
          loadMore ? [...prevBooks, ...data.items] : data.items
        );
        setQuery(newQuery);
        setStartIndex(loadMore ? startIndex + 12 : 12);
      } else {
        setBooks([]);
        setErrorMsg("No results found. Try another search.");
      }
    } catch (err) {
      console.error("Error fetching books:", err);
      setErrorMsg("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // ✅ Fetch default books on first load
  useEffect(() => {
    fetchBooks();
  }, []);

  // ✅ Handle shrinking header on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsShrunk(true);
      } else {
        setIsShrunk(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ Toggle favorite
  const toggleFavorite = (book) => {
    if (favorites.find((fav) => fav.id === book.id)) {
      setFavorites(favorites.filter((fav) => fav.id !== book.id));
    } else {
      setFavorites([...favorites, book]);
    }
  };

  return (
    <div className="app">
      {/* 🌟 Sticky & Shrinking Header */}
      <header className={`app-header ${isShrunk ? "shrink" : ""}`}>
        <h1>📚 Book Finder</h1>
        <SearchBar onSearch={(q) => fetchBooks(q)} />
      </header>

      {/* 📚 Main Content */}
      {isLoading ? (
        <div className="spinner"></div>
      ) : errorMsg ? (
        <p className="error-msg">{errorMsg}</p>
      ) : (
        <>
          <BookList
            books={books}
            onToggleFavorite={toggleFavorite}
            favorites={favorites}
          />

          {query && books.length > 0 && (
            <button
              className="load-more"
              onClick={() => fetchBooks(query, true)}
            >
              Load More
            </button>
          )}

          <Favorites favorites={favorites} onToggleFavorite={toggleFavorite} />
        </>
      )}
    </div>
  );
}

export default App;
