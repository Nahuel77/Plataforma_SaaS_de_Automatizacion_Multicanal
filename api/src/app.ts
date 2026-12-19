import express from "express";
import routes from "./routes";
import cors from "cors";

const morgan = require("morgan");
const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:3001",
      "http://localhost:8081",
    ],
    credentials: true,
  }),
);

app.use(express.json());

app.use(morgan("dev"));

app.use(routes);

export default app;
