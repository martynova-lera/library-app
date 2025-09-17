import React from 'react';

const Book = ({ title, author, pages, cover, isBorrowed }) => {
  return (
    <div className="book-card">
      <img src={cover} alt={title} className="book-cover" />
      <h3>{title}</h3>
      <p className="author">Автор: {author}</p>
      <p className="pages">Страниц: {pages}</p>
      {pages > 500 && <p className="big-novel">Большой роман</p>}
      <p className={`status ${isBorrowed ? 'borrowed' : 'available'}`}>
        {isBorrowed ? 'Выдана' : 'Доступна'}
      </p>
    </div>
  );
};

export default Book;