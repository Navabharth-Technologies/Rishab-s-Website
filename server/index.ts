import express from "express";
import { createPhysioSearchHandler } from "./contextRoute";

const app = express();
app.use(express.json());

app.post("/api/physio-search", createPhysioSearchHandler());

const port = Number(process.env.PORT) || 3001;
app.listen(port, () => {
  console.log(`Rishab API server listening on http://localhost:${port}`);
});
