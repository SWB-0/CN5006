const express = require('express');
const cors = require('cors');
const Books = require('./booksSchema');
const connectDB = require('./MongodbConnect');

console.log('Server2k25');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors());

app.get('/', (req, res) => {
  res.send('This is default');
});

app.get('/about', async (req, res) => {
  const count = await Books.countDocuments();
  console.log('Total documents count:', count);
  res.send('MongoDB Express React and Mongoose app. React runs in another application');
});

app.get('/allbooks', async (req, res) => {
  try {
    const books = await Books.find();
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve books', details: error.message });
  }
});

app.get('/getbook/:id', async (req, res) => {
  try {
    const book = await Books.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.json(book);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve book', details: error.message });
  }
});

app.post('/addbooks', async (req, res) => {
  try {
    console.log('Ref:', req.body);
    const newBook = new Books(req.body);
    await newBook.save();
    res.status(200).json({ books: 'book added successfully' });
  } catch (error) {
    res.status(400).json({ error: 'Adding new book failed', details: error.message });
  }
});

app.post('/updatebook/:id', async (req, res) => {
  try {
    const update = {
      booktitle: req.body.booktitle,
      PubYear: req.body.PubYear,
      author: req.body.author,
      Topic: req.body.Topic,
      formate: req.body.formate
    };

    const updatedBook = await Books.findByIdAndUpdate(
      req.params.id,
      { $set: update },
      { new: true, runValidators: true }
    );

    if (!updatedBook) {
      return res.status(404).json({ error: 'Book not found' });
    }

    res.status(200).json({
      message: 'Book updated successfully',
      book: updatedBook
    });
  } catch (error) {
    console.error('Update error:', error);
    res.status(500).json({ error: 'Failed to update book', details: error.message });
  }
});

app.post('/deleteBook/:id', async (req, res) => {
  try {
    const deletedBook = await Books.findByIdAndDelete(req.params.id);
    if (!deletedBook) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.status(200).send('Book Deleted');
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({ error: 'Failed to delete book', details: error.message });
  }
});

(async () => {
  await connectDB();
  app.listen(5000, () => {
    console.log('Server running on port 5000');
  });
})();