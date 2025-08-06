import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connect } from "./ConnectionDB/connection.js";
import router from "./routes/urlroutes.js";

dotenv.config({ override: true });

const app = express();
const port = process.env.PORT;

app.use(cors());
app.use(express.json());

connect();

app.use("/api", router);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
