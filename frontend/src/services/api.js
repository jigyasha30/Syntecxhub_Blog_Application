import axios from "axios";

const API = axios.create({
 baseURL: "https://syntecxhub-blog-application-3fb4.onrender.com/api",

  headers: {
    "Content-Type": "application/json",
  },
});


// =========================================
// AUTH
// =========================================

export const registerUser = (userData) => {
  return API.post("/auth/register", userData);
};


export const loginUser = (userData) => {
  return API.post("/auth/login", userData);
};


// =========================================
// BLOGS - GET ALL
// =========================================

export const getBlogs = () => {
  return API.get("/blogs");
};


// =========================================
// BLOGS - GET SINGLE
// =========================================

export const getBlogById = (id) => {
  return API.get(`/blogs/${id}`);
};


// =========================================
// BLOGS - CREATE
// =========================================

export const createBlog = (blogData) => {
  const token = localStorage.getItem("token");

  return API.post(
    "/blogs",
    blogData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};


// =========================================
// BLOGS - UPDATE
// =========================================

export const updateBlog = (id, blogData) => {
  const token = localStorage.getItem("token");

  return API.put(
    `/blogs/${id}`,
    blogData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};


// =========================================
// BLOGS - DELETE
// =========================================

export const deleteBlog = (id) => {
  const token = localStorage.getItem("token");

  return API.delete(
    `/blogs/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};


// =========================================
// AXIOS INSTANCE
// =========================================

export default API;