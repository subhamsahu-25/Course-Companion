import dotenv from "dotenv";
dotenv.config({ path: "./.env" });

import connectDB from "./db/db.js";
import app from "./app.js";

const PORT = process.env.PORT || 8000;

// Vercel runs this file as a serverless function and routes requests itself;
// everywhere else (Render, Docker, local) is a normal long-running server.
connectDB()
   .then(() => {
      if (process.env.VERCEL) return;
      app.listen(PORT, () => {
         console.log(`Server is running on port http://localhost:${PORT}`);
      });
   })
   .catch((err) => {
      console.error("MongoDB connection failed !!!", err);
   });

// Export app so Vercel can handle serverless requests
export default app;