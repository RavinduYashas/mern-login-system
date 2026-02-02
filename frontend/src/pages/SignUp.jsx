import { useNavigate, Link } from "react-router-dom";
import React, { useState } from "react"; 
import OAuth from "../components/OAuth";

const SignUp = () => {

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({});

  const handleChange = (e) => {
    setFormData({...formData, [e.target.id]: e.target.value });
    console.log(formData);
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    try{
        const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      console.log(data);

      if (data.success == false) {
        setLoading(false);
        setError(data.message);
        return;
        // alert("User created successfully!");
        // window.location.href = "/signin"; // Redirect to sign-in page
      }
      setLoading(false);
      setError(null);
      navigate("/signin"); // Redirect to sign-in page after successful signup

    }catch(err){
      setLoading(false);
      setError("An error occurred while signing up. Please try again.");
    }
    
  }

  return (
    <div className="p-3 md:w-1/3 w-full mx-auto bg-white rounded-lg shadow-md">
      <h1 className="text-3xl text-center font-semibold my-7">Sign Up</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Username"
          className="border border-gray-300 rounded-md p-2 w-full mb-4"
          id="username"
          onChange={handleChange}
        />
        <input
          type="email"
          placeholder="Email"
          className="border border-gray-300 rounded-md p-2 w-full mb-4"
          id="email"
          onChange={handleChange}
        />
        <input
          type="password"
          placeholder="Password"
          className="border border-gray-300 rounded-md p-2 w-full mb-4"
          id="password"
          onChange={handleChange}
        />

        <button className="bg-slate-700 text-white rounded-lg p-2 hover:opacity-95 uppercase transition-colors duration-300 disabled:opacity-80">
          {loading ? "loading..." : "Sign Up"}
        </button>
        <OAuth />
      </form>

      <div className="flex gap-2 mt-5">
        <p>Have an account?</p>
        <Link to={"/signin"}>
        <span className="text-blue-700 cursor-pointer hover:underline">
          Sign In
        </span>
        </Link>
      </div>

      {error && <p className="text-red-500 m"> {error} </p>}
    </div>
  );
};

export default SignUp;
