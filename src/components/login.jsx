import axios from 'axios';
import React, { useState } from 'react'
import { toast, Toaster } from 'sonner';
import {useNavigate } from "react-router-dom";
import Navbar from './navbar';
import Footer from './footer';

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async () => {
        try {
            setLoading(true)
            let response = await axios.get("https://68fb72de94ec96066026140a.mockapi.io/blogs/users");
            // const { data } = response;
            const users = response.data;
            const user = users.find((u) => u.email === email && u.password === password);
            console.log(users);
            console.log(email)
            console.log(password)
            if (user) {
                localStorage.setItem("authtoken", user.id);
                localStorage.setItem("username", user.username);
                toast.success("Login successfully!");
                localStorage.setItem("user", JSON.stringify(user));
                setLoading(false);
                navigate("/");
            } else {
                toast.error("Password and email incorrect!");
                
      }
            // toast.success("Login successfully!");
            
            // setLoading(false);
            // navigate("/");
        }
        catch (err) {
            setLoading(false)
            toast.error("err.message")
        }
    }
    return (
        <>
        <Navbar/>
        <div className="flex h-[80svh] justify-center items-center mx-auto max-w-xl">
            <div className="flex flex-col space-y-5 p-3 w-full">
                <h3 className='text-2xl font-medium'>Login</h3>
                <input type="email" placeholder="Email" className='border rounded-sm outline-blue-500 p-3' onChange={(e) => setEmail(e.target.value)} />
                <input type="password" placeholder='Password' className='border rounded-sm outline-blue-500 p-3' onChange={(e) => setPassword(e.target.value)} />
                <button className='rounded-sm p-3 bg-blue-300' onClick={handleSubmit}>
                    {loading ? "loading..." : "Login"}
                </button>
                <Toaster position='top-right' richColors />
            </div>
        </div>
        <Footer/>
        </>
    )
}
