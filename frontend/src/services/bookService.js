import api from './api';

export const getBooks = async (params = {}) => {
  const response = await api.get('/books', { params });
  return response.data;
};

export const getBook = async (id) => {
  const response = await api.get(`/books/${id}`);
  return response.data;
};

export const createBook = async (bookData) => {
  const formData = new FormData();
  Object.keys(bookData).forEach((key) => {
    if (key === 'image' && bookData[key]) {
      formData.append('image', bookData[key]);
    } else if (bookData[key] !== null && bookData[key] !== undefined) {
      formData.append(key, bookData[key]);
    }
  });
  const response = await api.post('/books', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const updateBook = async (id, bookData) => {
  const formData = new FormData();
  Object.keys(bookData).forEach((key) => {
    if (key === 'image' && bookData[key]) {
      formData.append('image', bookData[key]);
    } else if (bookData[key] !== null && bookData[key] !== undefined) {
      formData.append(key, bookData[key]);
    }
  });
  const response = await api.put(`/books/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const deleteBook = async (id) => {
  const response = await api.delete(`/books/${id}`);
  return response.data;
};

