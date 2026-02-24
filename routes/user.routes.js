import express from "express";
import User from "../models/user.model.js";
import { body, validationResult } from "express-validator";

const router = express.Router();

/* Validation Middleware */
const validateUser = [
  body("name").notEmpty().withMessage("Name required"),
  body("email").isEmail().withMessage("Valid email required"),
  body("age").isNumeric().withMessage("Age must be number"),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const error = new Error("Validation Error");
      error.statusCode = 400;
      error.details = errors.array();
      return next(error);
    }
    next();
  }
];

/* CREATE */
router.post("/", validateUser, async (req, res, next) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
});

/* READ */
router.get("/", async (req, res, next) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (err) {
    next(err);
  }
});

/* UPDATE */
router.put("/:id", validateUser, async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json(user);
  } catch (err) {
    next(err);
  }
});

/* DELETE */
router.delete("/:id", async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json({ message: "User deleted" });
  } catch (err) {
    next(err);
  }
});

export default router;