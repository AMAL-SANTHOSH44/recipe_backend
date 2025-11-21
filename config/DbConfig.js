const mongoose = require("mongoose");

const connectionString = process.env.connectionString;

mongoose
  .connect(connectionString)
  .then((res) => {
    console.log("Successfully Connected to MongoDB");
  })
  .catch((error) => {
    console.log(error);
  });
