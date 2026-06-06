import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/mydatabase";
let dbConnect;

export const ConnectToDB = (cb) => {
  //cb refers to a callback function to handle the asynchronous connection process
  MongoClient.connect(uri) //use the MongoClient to connect to the MongoDB server using the provided URI
    .then((client) => {
      //client represents the connected MongoDB client instance
      dbConnect = client.db();
      return cb(); //the callBack function is called with no arguments to confirm a successful connection
    })
    .catch((err) => {
      console.log(err);
      return cb(err);
    });
};

export const GetDB = () => dbConnect; //GetDB is a function that returns the connected database
