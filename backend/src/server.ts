import dontenv from "dotenv";
dontenv.config();
console.log("OpenRouter Key:", process.env.OPENROUTER_API_KEY);



import app from "./app";

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});