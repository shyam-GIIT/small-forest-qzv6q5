import React, { useState } from "react";
import "./index.css";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchBooks = async () => {
    if (!query) return;
    setLoading(true);

    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?q=${query}`
      );
      const data = await response.json();
      setBooks(data.docs.slice(0, 20)); // show first 20 results
    } catch (error) {
      console.error("Error fetching books:", error);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <span>📚</span> Book Finder
      </h1>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Search for a book..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && fetchBooks()}
          className="px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
        <button
          onClick={fetchBooks}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition"
        >
          Search
        </button>
      </div>

      {loading && <p className="text-gray-500">Loading...</p>}

      {!loading && books.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full max-w-6xl">
          {books.map((book) => (
            <div
              key={book.key}
              className="bg-white rounded-2xl shadow hover:shadow-lg transition p-4 flex flex-col items-center"
            >
              {book.cover_i ? (
                <img
                  src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                  alt={book.title}
                  className="w-40 h-56 object-cover rounded-lg mb-4"
                />
              ) : (
                <div className="w-40 h-56 bg-gray-300 rounded-lg flex items-center justify-center text-gray-500 mb-4">
                  No Cover
                </div>
              )}
              <h2 className="font-semibold text-lg text-center">
                {book.title}
              </h2>
              <p className="text-sm text-gray-600 text-center">
                {book.author_name
                  ? book.author_name.join(", ")
                  : "Unknown Author"}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {book.first_publish_year
                  ? `First published: ${book.first_publish_year}`
                  : "Unknown year"}
              </p>
            </div>
          ))}
        </div>
      )}

      {!loading && books.length === 0 && query && (
        <p className="text-gray-500 mt-4">No books found.</p>
      )}
    </div>
  );
}

export default App;
