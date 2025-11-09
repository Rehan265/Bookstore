import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectToDb from "./db/connect-to-db.js";
import bookRouter from "./routes/book-routes.js";
import errorHandler from "./middlewares/error-handler.js";
import authenticationRouter from "./routes/authentication-routes.js";
dotenv.config();
const port = process.env.PORT || 5001;

connectToDb();
const app = express();

// app.use(
//   cors({
//     origin: "http://localhost:5173/",
//     methods: ["GET", "PUT", "POST", "DELETE"],
//     allowedHeaders: ["Content-Type"],
//   })
// );

app.use(cors("*"));

app.use(express.json());
app.use("/api/v1/book", bookRouter);
app.use("/api/v1/auth", authenticationRouter);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
