import React from 'react';
import Book from './book';

const Catalog = () => {
  const bookData = [
    {
      title: "Мастер и Маргарита",
      author: "М. Булгаков",
      pages: 480,
      cover: "/image1.png",
      isBorrowed: false,
    },
    {
      title: "Преступление и наказание",
      author: "Ф. Достоевский",
      pages: 670,
      cover: "/image.png",
      isBorrowed: true,
    },
  ];

  return (
    <div className="catalog">
      <h2>Каталог книг</h2>
      <div className="books-list">
        {bookData.map((book, index) => (
          <Book
            key={index}
            title={book.title}
            author={book.author}
            pages={book.pages}
            cover={book.cover}
            isBorrowed={book.isBorrowed}
          />
        ))}
      </div>
    </div>
  );
};

export default Catalog;