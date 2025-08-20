/* eslint-disable react/prop-types */
import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import {toast} from "react-toastify"

export default function Register() {
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:4000/api/auth/register", {
        email,
        password,
      });
      if(res.success){
        toast.success(res.message)
      }
      else{
         toast.error(res.message)
      }
      navigate("/login");
    } catch (error) {
      alert("Email đã được sử dụng hoặc lỗi server");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100 px-4">
      <form
        onSubmit={handleRegister}
        className="bg-white shadow-md rounded-lg p-8 w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Đăng ký</h2>
        <input
          type="email"
          placeholder="Email"
          className="mb-4 w-full px-4 py-2 border rounded-md"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Mật khẩu"
          className="mb-4 w-full px-4 py-2 border rounded-md"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="w-full bg-blue-600 text-white py-2 rounded-md">
          Đăng ký
        </button>
        <p className="mt-4 text-sm text-center">
          Đã có tài khoản?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Đăng nhập
          </Link>
        </p>
      </form>
    </div>
  );
}
