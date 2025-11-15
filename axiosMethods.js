const axios = require('axios');

// Task 10 - Async Callback
function getAllBooksCallback(callback) {
  axios.get('http://localhost:3000/books')
    .then(res => callback(null, res.data))
    .catch(err => callback(err));
}

// Task 11 - Promises
function getBookByISBN(isbn) {
  return axios.get(`http://localhost:3000/books/isbn/${isbn}`);
}

// Task 12 - Async/Await
async function getBooksByAuthor(author) {
  try {
    const res = await axios.get(`http://localhost:3000/books/author/${author}`);
    return res.data;
  } catch (err) {
    throw err;
  }
}

// Task 13 - Async/Await
async function getBooksByTitle(title) {
  try {
    const res = await axios.get(`http://localhost:3000/books/title/${title}`);
    return res.data;
  } catch (err) {
    throw err;
  }
}

module.exports = { getAllBooksCallback, getBookByISBN, getBooksByAuthor, getBooksByTitle };
