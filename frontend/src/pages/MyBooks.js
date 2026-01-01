import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getBooks } from '../services/bookService';
import { deleteBook } from '../services/bookService';
import { useAuth } from '../context/AuthContext';
import BookCard from '../components/BookCard';
import './MyBooks.css';

const MyBooks = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && (user.role === 'seller' || user.role === 'admin')) {
      loadBooks();
    }
  }, [user]);

  const loadBooks = async () => {
    try {
      const params = { seller: user.id };
      const response = await getBooks(params);
      setBooks(response.data);
    } catch (error) {
      console.error('Error loading books:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await deleteBook(id);
        loadBooks();
      } catch (error) {
        alert('Failed to delete book');
      }
    }
  };

  if (!user || (user.role !== 'seller' && user.role !== 'admin')) {
    return <div className="error">Only sellers can access this page</div>;
  }

  return (
    <div className="my-books">
      <div className="my-books-container">
        <div className="page-header">
          <h2>My Books</h2>
          <button onClick={() => navigate('/books/add')} className="btn-add">
            Add New Book
          </button>
        </div>
        {loading ? (
          <div className="loading">Loading...</div>
        ) : books.length === 0 ? (
          <div className="no-books">
            <p>You haven't added any books yet.</p>
            <button onClick={() => navigate('/books/add')} className="btn-primary">
              Add Your First Book
            </button>
          </div>
        ) : (
          <div className="books-grid">
            {books.map((book) => (
              <div key={book._id} className="book-card-wrapper">
                <BookCard book={book} />
                <div className="book-actions">
                  <button
                    onClick={() => navigate(`/books/${book._id}/edit`)}
                    className="btn-edit"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(book._id)}
                    className="btn-delete"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBooks;

