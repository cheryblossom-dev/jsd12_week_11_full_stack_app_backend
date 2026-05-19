import express from "express";
import { users } from "./fakeData/fakeUsers.js";
import { router as apiRoutes } from "./routes/index.js";
import { connectDB } from "./config/mongodb.js";
import { connectSupabase } from "./config/suphabase.js";
const app = express();
import cors from "cors";
//midlewareฟังชั่นที่รับและมีอะไรออกไป
app.use(cors());
///ขาเข้าจาก userมาเราแปลงjsonเป็นjs
app.use(express.json());

app.get("/", (req, res) => {
  res.send(`<!doctype html>
  <html lang="en">
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>Express + Tailwind</title>
      <script src="https://cdn.tailwindcss.com"></script>
    </head>
    <body class="min-h-screen bg-gray-50 text-gray-800">
      <main class="max-w-2xl mx-auto p-8">
        <div class="rounded-xl bg-white shadow-sm ring-1 ring-gray-100 p-8">
          <h1 class="text-3xl font-bold tracking-tight text-blue-600">
            Hello Client, I am your Server!
          </h1>
          <p class="mt-3 text-gray-600">
            This page is styled with <span class="font-semibold">Tailwind CSS</span> via CDN.
          </p>
          <div class="mt-6 flex flex-wrap items-center gap-3">
            <a href="/api/v2/users" class="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
              GET /users
            </a>
            <span class="text-xs text-gray-500">Try POST/PUT/DELETE with your API client.</span>
          </div>
        </div>
        <footer class="mt-10 text-center text-xs text-gray-400">
          Express server running with Tailwind via CDN
        </footer>
      </main>
    </body>
  </html>`);
});
app.use("/api", apiRoutes);

// app.get("/users", (req, res) => {
//   ////ขาส่งออกไปจากเราไปหา user ก็ต้องแปลงjsเป็นjsonเพื่อส่งออกนอกเครื่อง
//   res.json(users);
// });

// app.post("/users", (req, res) => {
//   const { username, email } = req.body || {};
//   if (!username || !email) {
//     res.status(400).json({ message: "Please provide username and email" });
//     return;
//   }
//   const nexId = String(
//     (users.reduce((maxId, user) => Math.max(Number(user.id), maxId), 0) || 0) +
//       1,
//   );
//   const newUser = { id: nexId, username, email };
//   users.push(newUser);
//   res.status(201).json(newUser);
// });

// app.put("/users/:id", (req, res) => {
//   const user = users.find((u) => u.id === req.params.id);
//   if (!user) {
//     res.status(404).json({ error: "User not found" });
//     return;
//   }
//   const { username, email, password } = req.body || {};
//   if (!username || !email || !password) {
//     return res
//       .status(400)
//       .json({ error: "username, email and password are required" });
//   }
//   user.username = username;
//   user.email = email;
//   user.password = password;
//   res.status(200).json(user);
// });
const PORT = 3002;
//ถ้าไม่ได้ connect กับ DB จะไม่สามารถเชื่อมต่อได้
// await connectDB();

await connectSupabase();
await connectDB();

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}🌏`);
});
