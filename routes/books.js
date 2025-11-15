const express = require('express');
const router = express.Router();
const booksController = require('../controllers/booksController');

// Task 1: Get all books
router.get('/', booksController.getAllBooks);

// Task 2: Get book by ISBN
router.get('/isbn/:isbn', booksController.getBookByISBN);

// Task 3: Get books by author
router.get('/author/:author', booksController.getBooksByAuthor);

// Task 4: Get books by title
router.get('/title/:title', booksController.getBooksByTitle);

// Task 5: Get book review
router.get('/review/:isbn', booksController.getBookReview);

// Task 8: Add/Modify review
router.put('/review/:isbn', booksController.addOrModifyReview);

// Task 9: Delete review
router.delete('/review/:isbn', booksController.deleteReview);

module.exports = router;
