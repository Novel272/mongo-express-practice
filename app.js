import "dotenv/config"; // <--- ADD THIS AT THE VERY TOP
import express from "express";
import { ConnectToDB, GetDB } from "./db.js";
import { ObjectId } from "mongodb";

const app = express();
app.use(express.json());
const port = 5000;

let db;
ConnectToDB((err) => {
  if (!err) {
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
    db = GetDB();
  }
});

app.get("/books", (req, res) => {
  const page = parseInt(req.query.p) || 0;
  const booksPerPage = 3;
  let books = [];
  db.collection("books")
    .find() //return a cursor to the documents in the "books" collection
    .sort({ author: 1 })
    .skip(page * booksPerPage)
    .limit(booksPerPage)
    .forEach((book) => {
      //use forEach to iterate through the cursor and push each book into the books array
      books.push(book);
    })
    .then(() => {
      res.status(200).json(books); //return the array of books that we created at the beginning of the app.get
    })
    .catch(() => {
      res.status(500).json({ error: "Failed to retrieve books" });
    });
});

app.get("/books/:id", (req, res) => {
  const Bid = req.params.id;
  if (ObjectId.isValid(Bid)) {
    db.collection("books")
      .findOne({ _id: new ObjectId(Bid) }) //we need the ObjectId function to convert the string ID from the URL into a MongoDB ObjectId
      .then((book) => {
        //book represents the document that matches the provided ID
        res.status(200).json(book);
      })
      .catch(() => {
        res.status(500).json({ error: "Failed to retrieve book" });
      });
  } else {
    res.status(400).json({ error: "Invalid book ID" });
  }
});

app.post("/books", (req, res) => {
  const book = req.body;
  db.collection("books")
    .insertOne(book)
    .then((result) => {
      res.status(200).json(result);
    })
    .catch(() => {
      res.status(500).json({ err: "Failed to add book" });
    });
});

app.delete("/books/:id", (req, res) => {
  const bId = req.params.id;
  if (ObjectId.isValid(bId)) {
    db.collection("books")
      .deleteOne({ _id: new ObjectId(bId) })
      .then((result) => {
        res.status(200).json(result);
      })
      .catch(() => {
        res.status(500).json({ err: "Failed to delete book" });
      });
  } else {
    res.status(400).json({ err: "Invalid book ID" });
  }
});

app.patch("/books/:id", (req, res) => {
  const updateData = req.body;
  const bId = req.params.id;
  if (ObjectId.isValid(bId)) {
    db.collection("books")
      .updateOne({ _id: new ObjectId(bId) }, { $set: updateData })
      .then((result) => {
        res.status(200).json(result);
      })
      .catch(() => {
        res.status(500).json({ err: "Failed to update book" });
      });
  } else {
    res.status(400).json({ err: "Invalid book ID" });
  }
});
