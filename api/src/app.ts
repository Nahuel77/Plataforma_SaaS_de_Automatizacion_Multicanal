import express from "express";
import routes from "./routes";
import cors from "cors";

const app = express();

app.use((req, _res, next) => {
  console.log("REQUEST:", req.method, req.url);
  next();
});

app.use(
  cors({
    origin: "http://localhost:3001",
    credentials: true,
  }),
);

app.use(express.json());

app.use(routes);

export default app;
