import User from '../models/User.js';

export const register = async (req, res) => {
  const { email, password } = req.body;
  try {
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "Email đã tồn tại" });

    await User.create({ email, password });

    res.status(201).json({ success: true, message: "Đăng ký thành công" });
  } catch (err) {
    res.status(500).json({ success: false,message: "Đăng ký thất bại" });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(password === user.password)) {
    return res.status(400).json({ success: false,message: 'Sai thông tin đăng nhập' });
  }


  res.json({success: true,user, message: "Đăng nhập thành công" });
};
