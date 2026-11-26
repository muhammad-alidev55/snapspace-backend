const mongooes = require("mongoose");

async function connectDb() {
  try {
    await mongooes.connect(process.env.MONGO_URI);
    console.log("Connected to DB"); 
  } catch (err) {
    console.log(err);
  }
}

module.exports = connectDb;
