// import express, { Request, Response } from "express";
// import cors from "cors";
// import { Client } from "pg";

// const app = express();
// const port = 3000;

// app.use(cors());
// app.use(express.json());

// // PostgreSQL client configuration
// const client = new Client({
//   host: "localhost",
//   port: 5432,
//   user: "postgres",
//   password: "12345",
//   database: "school",
// });

// // Connect to PostgreSQL
// client
//   .connect()
//   .then(() => console.log("✅ Connected to PostgreSQL"))
//   .catch((err) => console.error("❌ Connection failed:", err));

// // Route to get data
// app.get("/data", async (req: Request, res: Response) => {
//   try {
//     const result = await client.query("SELECT * FROM students");
//     res.json(result.rows);
//   } catch (error) {
//     console.error("Query failed:", error);
//     res.status(500).json({ error: "Database query failed" });
//   }
// });

// // Start the server
// app.listen(port, () => {
//   console.log(`🚀 Server running on http://localhost:${port}`);
// });
