import React from 'react';
import { Link } from 'react-router-dom';
import { getImageUrl } from '../utils/constants';
import './BookCard.css';

const BookCard = ({ book }) => {
  return (
    <div className="book-card">
      <div className="book-image">
        {book.image ? (
          <img src={getImageUrl(book.image)} alt={book.title} />
        ) : (
          <div className="book-placeholder">📖</div>
        )}
      </div>
      <div className="book-info">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">by {book.author}</p>
        <p className="book-category">{book.category?.name || 'Uncategorized'}</p>
        <div className="book-footer">
          <span className="book-price">${book.price}</span>
          <span className={`book-stock ${book.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
            {book.stock > 0 ? `In Stock (${book.stock})` : 'Out of Stock'}
          </span>
        </div>
        <Link to={`/books/${book._id}`} className="btn-view">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default BookCard;

