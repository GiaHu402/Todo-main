import Todo from '../models/Todo.js';

export const getTodos = async (req, res) => {
  try {
    const { id } = req.query; // Dùng query ?id=...
    const todos = await Todo.find({ user: id });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: "Lỗi khi lấy todos" });
  }
};

export const createTodo = async (req, res) => {
  try {
    const todo = await Todo.create({
      title: req.body.title,
      user: req.body.id
    });
    res.json(todo);
  } catch (err) {
    res.status(500).json({ message: "Lỗi khi thêm todo" });
  }
};

export const updateTodo = async (req, res) => {
  try {
    const todo = await Todo.findOneAndUpdate(
      { _id: req.params.id, user: req.body.id },
      req.body,
      { new: true }
    );
    res.json(todo);
  } catch (err) {
    res.status(500).json({ message: "Lỗi khi cập nhật" });
  }
};

export const deleteTodo = async (req, res) => {
  try {
    await Todo.findByIdAndDelete(req.params.id);
    res.json({ message: 'Todo deleted' });
  } catch (err) {
    res.status(500).json({ message: "Lỗi khi xoá" });
  }
};
