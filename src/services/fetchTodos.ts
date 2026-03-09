import axios from "axios";
import type { Todo } from "../types/types";
axios.defaults.baseURL = import.meta.env.VITE_API_URL;

export async function fetchTodos() {
  const response = await axios.get<Todo[]>("/todos");
  return response.data;
}
