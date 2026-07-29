import express from "express";
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import chatroutes from "./routes/chat.js";
import authroutes from "./routes/auth.js";

const app = express();
const port = 8080;

// Middleware
app.use(express.json());
app.use(cors());
app.use("/api", chatroutes);
app.use("/api/auth", authroutes);

// Start server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  connectDB();
});

const connectDB = async () => {
  try {
    console.log(process.env.MONGODB_URI);
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
};

// Call the connectDB function

// Route
app.post("/test", async (req, res) => {

  // Options object for fetch()
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
    },

    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",

      messages: [
        {
          role: "user",
          content: req.body.message
        }
      ]
    })
  };

  // try...catch MUST be inside the route
  try {

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      options
    );

    const data = await response.json();

    console.log(data.choices[0].message.content);

    res.send(data);

  } catch (err) {

    console.log(err);

    res.status(500).send("Something went wrong");

  }

});