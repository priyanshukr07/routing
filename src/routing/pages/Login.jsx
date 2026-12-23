import React from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const navigate = useNavigate()

    const handleSubmit = (e)=>{
        e.preventDefault()
        navigate('/profile')
    }
  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" className="bg-amber-100 border-2 rounded-xl" /><br /><br />
        <input type="password" className="bg-amber-100 border-2 rounded-xl" /><br /><br />
        <button type="submit" className="px-7 rounded-xl bg-amber-400">Login</button>
      </form>
    </div>
  );
};

export default Login;
