import express from "express";

import {
  createBlog,
  getBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
} from "../controllers/blogController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Public
router.get("/", getBlogs);
router.get("/:id", getBlogById);

// Protected
router.post("/", protect, createBlog);
router.put("/:id", protect, updateBlog);
router.delete("/:id", protect, deleteBlog);

export default router;