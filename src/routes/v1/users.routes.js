import { Router } from "express";
import { users } from "../../fakeData/fakeUsers.js";

const router = Router();

app.get("/", (req, res) => {
  ////ขาส่งออกไปจากเราไปหา user ก็ต้องแปลงjsเป็นjsonเพื่อส่งออกนอกเครื่อง
  res.json(users);
});

app.put("/users/:id", (req, res) => {
  const user = users.find((u) => u.id === req.params.id);
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  const { username, email, password } = req.body || {};
  if (!username || !email || !password) {
    return res
      .status(400)
      .json({ error: "username, email and password are required" });
  }
  user.username = username;
  user.email = email;
  user.password = password;
  res.status(200).json(user);
});

//router.delete();
