/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import axios from "axios";

export default function TodoApp({ id }) {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTodos = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/todos", {
        params: { id }, // truyền ?id=...
      });
      setTodos(res.data); // Mảng todos
    } catch (err) {
      console.error("Lỗi khi lấy todos:", err);
    }
  };

  const addTodo = async () => {
    if (!title.trim()) return;
    try {
      const res = await axios.post("http://localhost:4000/api/todos", {
        title,
        id,
      });
      setTodos([...todos, res.data]); // todo object
      setTitle("");
    } catch (err) {
      console.error("Lỗi khi thêm todo:", err);
    }
  };

  const remove = async (todoId) => {
    try {
      await axios.delete(`http://localhost:4000/api/todos/${todoId}`);
      setTodos(todos.filter((t) => t._id !== todoId));
    } catch (err) {
      console.error("Lỗi khi xoá:", err);
    }
  };

  useEffect(() => {
    if (id) fetchTodos();
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-xl mx-auto bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-2xl font-bold text-center mb-4">📝 Todo App</h1>
        <div className="flex mb-4 gap-2">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 px-4 py-2 border rounded-md focus:outline-none"
            placeholder="Thêm công việc..."
          />
          <button
            onClick={addTodo}
            className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600"
          >
            Thêm
          </button>
        </div>
        <ul className="space-y-2">
          {todos.length > 0 ? (
            todos.map((todo) => (
              <li
                key={todo._id}
                className="flex justify-between items-center p-2 border-b"
              >
                <span>{todo.title}</span>
                <button
                  onClick={() => remove(todo._id)}
                  className="text-red-500 hover:text-red-700"
                >
                  ❌
                </button>
              </li>
            ))
          ) : (
            <p className="text-center text-gray-400">Danh sách rỗng</p>
          )}
        </ul>
      </div>
    </div>
  );
}
