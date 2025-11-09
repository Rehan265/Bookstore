import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
const connectionString = process.env.CONNECTION_STRING;

const connectToDb = async () => {
  try {
    const myDBConnection = await mongoose.connect(connectionString);
    console.log(myDBConnection.connection.host);
    console.log(myDBConnection.connection.name);
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
};

export default connectToDb;
