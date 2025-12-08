import cors from "cors";
import dotenv from "dotenv";
import express from "express";

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

// middleware
app.use(express.json());
app.use(cors());

// Routes

// Errror Handling Middleare
// Server Running
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
