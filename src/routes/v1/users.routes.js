import { Router } from "express";
import { users } from "../../fakeData/fakeUsers.js";

export const router = Router();

router.get("/", (req, res) => {
  res.json(users);
});

// router.get("/:id", (req, res) => {
//   const selectProduct = products.find((p) => p.id === req.params.id);
//   res.status(200).json(selectProduct);
// });

router.post("/", (req, res) => {
  const { username, email } = req.body || {};

  if (!username || !email) {
    return res.status(400).json({ error: "username and email are required" });
  }

  // Simple incremental string id based on current mock data
  //   เอา id ของ user มาแปลงเป็นตัวเลข
  // แล้วหาค่าที่มากที่สุด
  // ถ้าไม่มีค่าให้ใช้ 0
  // จากนั้นบวก 1
  const nextId = String(
    (users.reduce((max, u) => Math.max(max, Number(u.id)), 0) || 0) + 1,
  );

  const newUser = { id: nextId, username: username, email: email };

  users.push(newUser);

  return res.status(201).json(newUser);
});

router.put("/:id", (req, res) => {
  // ...
});

// router.delete();
