import dotenv from "dotenv";
import app from "./app.ts";
import { response } from "express";

dotenv.config();

const PORT = process.env.PORT || 3000;

// app.get("/", async (request, response) => {
//   response.json({ mess: "hello" });
// });

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
