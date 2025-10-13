import dotenv from "dotenv";
import app from "./app.ts";
import { response } from "express";

dotenv.config();

const PORT = process.env.PORT || 3000;

// app.post("/", async (request, response) => {
//   const vremeOd = request.body.vremeOd;
//   const vremeDo = request.body.vremeDo;

//   const rez: Validation = timeValidation(vremeOd, vremeDo);
//   response.json({ mess: rez });
// });

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
