import { Router } from "express";
import { User } from "../../modules/users/user.model.js";
import { supabase } from "../../config/suphabase.js";
import { getUsers, createUser } from "../../modules/users/user.controller.js";

export const router = Router();
const userResponse = (doc) => {
  const user = doc.toObject();
  delete user.password;
  return user;
};
router.get("/", getUsers);
router.post("/", createUser);

router.get("/", async (req, res) => {
  try {
    const users = await User.find();
    return res.status(200).json({ success: true, data: users });
  } catch (err) {
    return res.status(400).json({ success: false, error: err });
  }
});

// router.get("/:id", (req, res) => {
//   const selectProduct = products.find((p) => p.id === req.params.id);
//   res.status(200).json(selectProduct);
// });

router.post("/", async (req, res) => {
  const { username, email, password, role } = req.body || {};

  if (!username || !email || !password) {
    const err = new Error("username, email and password are required");
    err.name = "ValidationError";
    err.status = 400;
    return res.status(400).json({ success: false, error: err });
  }
  try {
    const doc = await User.create({
      username: username,
      email: email,
      password: password,
      role: role,
    });
    return res.status(201).json({ success: true, data: userResponse(doc) });
  } catch (err) {
    return res.status(400).json({ success: false, error: err });
  }
});
const PG_SELECT = "id,username,email,password,role,created_at,updated_at";
router.get("/pg", async (req, res) => {
  try {
    const { data, error } = await supabase.from("users").select(PG_SELECT);
    if (error) throw error;
    return res.status(200).json({ success: true, data });
  } catch (err) {
    return res.status(400).json({ success: false, error: err.message });
  }
});

router.post("/pg", async (req, res) => {
  const { username, email, password, role } = req.body || {};

  if (!username || !email || !password) {
    const err = new Error("username, email and password are required");
    err.name = "ValidationError";
    err.status = 400;
    return res.status(400).json({ success: false, error: err });
  }
  try {
    const { data, error } = await supabase
      .from("users")
      .insert({
        username: username,
        email: email,
        password: password,
        role: role,
      })
      .select(PG_SELECT)
      .single();
    if (error) throw error;
    return res.status(201).json({ success: true, data });
  } catch (err) {
    return res.status(400).json({ success: false, error: err.message });
  }
});
router.put("/pg/:id", async (req, res) => {
  const { username, email, password, role } = req.body || {};

  try {
    const { data, error } = await supabase
      .from("users")
      .update({
        username,
        email,
        password,
        role,
      })
      .eq("id", req.params.id)
      .select(PG_SELECT)
      .single();

    if (error) throw error;

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      error: err.message,
    });
  }
});
router.delete("/pg/:id", async (req, res) => {
  try {
    const { error } = await supabase
      .from("users")
      .delete()
      .eq("id", req.params.id);

    if (error) throw error;

    return res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      error: err.message,
    });
  }
});

router.put("/:id", async (req, res) => {
  // ...
});

router.delete("/:id", async (req, res) => {
  // ...
});
