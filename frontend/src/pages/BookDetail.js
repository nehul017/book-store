import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getBook } from '../services/bookService';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../hooks/useCart';
import { getImageUrl } from '../utils/constants';
import './BookDetail.css';

const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    loadBook();
  }, [id]);

  const loadBook = async () => {
    try {
      const response = await getBook(id);
      setBook(response.data);
    } catch (error) {
      console.error('Error loading book:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (user.role !== 'customer') {
      alert('Only customers can add to cart');
      return;
    }
    if (book.stock < quantity) {
      alert('Insufficient stock');
      return;
    }
    addToCart(book, quantity);
    alert('Added to cart!');
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!book) {
    return <div className="error">Book not found</div>;
  }

  return (
    <div className="book-detail">
      <div className="book-detail-container">
        <div className="book-image-section">
          {book.image ? (
            <img src={getImageUrl(book.image)} alt={book.title} />
          ) : (
            <div className="book-placeholder-large">📖</div>
          )}
        </div>
        <div className="book-info-section">
          <h1>{book.title}</h1>
          <p className="author">by {book.author}</p>
          <p className="category">Category: {book.category?.name || 'Uncategorized'}</p>
          {book.description && (
            <div className="description">
              <h3>Description</h3>
              <p>{book.description}</p>
            </div>
          )}
          <div className="price-section">
            <span className="price">${book.price}</span>
            <span className={`stock ${book.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
              {book.stock > 0 ? `In Stock (${book.stock})` : 'Out of Stock'}
            </span>
          </div>
          {user?.role === 'customer' && book.stock > 0 && (
            <div className="cart-section">
              <div className="quantity-selector">
                <label>Quantity:</label>
                <input
                  type="number"
                  min="1"
                  max={book.stock}
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                />
              </div>
              <button onClick={handleAddToCart} className="btn-add-cart">
                Add to Cart
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookDetail;

