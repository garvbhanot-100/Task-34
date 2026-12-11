import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const getUsers = () => axios.get(API_URL + "/users");

export const addUser = (user) => axios.post(API_URL + "/users", user);

export const getPosts = () => axios.get(API_URL + "/posts");

export const addPost = (post) => axios.post(API_URL + "/posts", post);
