const fs = require('fs');
const books = require('../data/books.json');
let reviews = require('../reviews.json');  // load reviews

// Task 1
exports.getAllBooks = (req, res) => {
  res.json(books);
};

// Task 2
exports.getBookByISBN = (req, res) => {
  const book = books.find(b => b.isbn === req.params.isbn);
  res.json(book || { message: 'Book not found' });
};

// Task 3
exports.getBooksByAuthor = (req, res) => {
  const filtered = books.filter(b => b.author === req.params.author);
  res.json(filtered);
};

// Task 4
exports.getBooksByTitle = (req, res) => {
  const filtered = books.filter(b => b.title === req.params.title);
  res.json(filtered);
};

// Task 5
exports.getBookReview = (req, res) => {
  const isbn = req.params.isbn;
  res.json(reviews[isbn] || { message: 'No reviews yet' });
};

// Task 8
exports.addOrModifyReview = (req, res) => {
  const isbn = req.params.isbn;
  const { username, review } = req.body;
  if (!reviews[isbn]) reviews[isbn] = {};
  reviews[isbn][username] = review;
  res.json({ message: 'Review added/modified', reviews: reviews[isbn] });
};

// Task 9
exports.deleteReview = (req, res) => {
  const isbn = req.params.isbn;
  const { username } = req.body;
  if (reviews[isbn] && reviews[isbn][username]) {
    delete reviews[isbn][username];
    res.json({ message: 'Review deleted', reviews: reviews[isbn] });
  } else {
    res.json({ message: 'Review not found' });
  }
};
