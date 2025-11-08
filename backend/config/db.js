const mongoose = require("mongoose");

const connectDB = async (uri) => {
  try {
    await mongoose.connect(uri, { dbName: "task_manager" });
    console.log("MongoDB Connected");
  } catch (err) {
    console.log("Error in conneting MongoDB", err);
    process.exit(1);
  }
};

module.exports = connectDB;
