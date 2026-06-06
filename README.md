# MongoDB Books API

A RESTful API built with Express and the raw MongoDB driver to master core MongoDB concepts including pagination, document querying, and REST routing.

## 🎯 Project Purpose

This project demonstrates practical implementation of:

- **Raw MongoDB Driver** - Direct MongoDB client usage without ORMs like Mongoose
- **Pagination** - Efficient data retrieval with skip/limit patterns
- **RESTful Routing** - Clean API endpoints for resource management

## 🛠️ Tech Stack

- **Runtime**: Node.js (ES Modules)
- **Framework**: Express.js
- **Database**: MongoDB
- **Environment**: dotenv for configuration

## 📋 Prerequisites

- Node.js (v16+)
- MongoDB server running locally or remote connection string
- npm

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Create a `.env` file in the root directory:

```env
MONGODB_URI=mongodb://localhost:27017/mydatabase
```

For remote MongoDB, update the URI accordingly (e.g., MongoDB Atlas connection string).

### 3. Start the Server

```bash
node app.js
```

The server will start on `http://localhost:5000`

## 📚 API Endpoints

### Get All Books (Paginated)

```
GET /books?p=0
```

- **Query Parameters**: `p` - page number (0-indexed)
- **Items per page**: 3
- **Response**: Array of book documents sorted by author

**Example:**

```bash
curl http://localhost:5000/books?p=0
```

### Get Book by ID

```
GET /books/:id
```

- **URL Parameter**: `id` - MongoDB ObjectId of the book
- **Response**: Single book document or error message

**Example:**

```bash
curl http://localhost:5000/books/507f1f77bcf86cd799439011
```

## 🔑 Key Features

### Raw MongoDB Driver

- Direct use of `MongoClient` and collection methods
- No abstraction layer - work directly with MongoDB queries

### Pagination Pattern

```javascript
.skip(page * booksPerPage)
.limit(booksPerPage)
```

Efficiently retrieves paginated results by skipping and limiting documents.

### ObjectId Validation

```javascript
if (ObjectId.isValid(Bid)) {
  // Only process valid MongoDB ObjectIds
}
```

Validates MongoDB ObjectIds before database queries.

### Cursor Handling

```javascript
.find()
.forEach((book) => {
  books.push(book);
})
```

Iterates through MongoDB cursors to collect results.

## 📁 Project Structure

```
.
├── app.js           # Express application and route handlers
├── db.js            # MongoDB connection and database functions
├── package.json     # Project dependencies
└── README.md        # This file
```

## 🔧 Configuration

### Environment Variables

- `MONGODB_URI` - MongoDB connection string (defaults to `mongodb://localhost:27017/mydatabase`)

### Server Port

- Port: `5000` (configurable in `app.js`)

## 📝 Sample Database Setup

To test with sample data, insert documents into the `books` collection:

```javascript
db.collection("books").insertMany([
  { title: "Book One", author: "Author A" },
  { title: "Book Two", author: "Author B" },
  { title: "Book Three", author: "Author C" },
]);
```

## ⚙️ Error Handling

- **Invalid ObjectId**: Returns 400 Bad Request
- **Database Errors**: Returns 500 Internal Server Error
- **Missing Resources**: Returns 404 Not Found

## 💡 Learning Outcomes

Through this project, you'll understand:

- How to connect to MongoDB using the native driver
- Implementing efficient pagination in REST APIs
- Querying and filtering MongoDB documents
- Error handling in asynchronous Node.js operations
- RESTful API design principles

## 🤝 License

ISC

## 📖 Additional Resources

- [MongoDB Node.js Driver](https://www.mongodb.com/docs/drivers/node/)
- [Express.js Documentation](https://expressjs.com/)
- [MongoDB ObjectId](https://www.mongodb.com/docs/manual/reference/method/ObjectId/)
