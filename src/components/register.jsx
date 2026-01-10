import React, { useState } from "react";
import Navbar from "./navbar";
import Footer from "./footer";
import axios from "axios";
import { toast, Toaster } from "sonner"
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function Register() {
    const [username, setUsername] = useState(null);
    const [email, setEmail] = useState(null);
    const [password, setPassword] = useState(null);
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate();
    
    const handleSubmit = async () => {
        try {
            setLoading(true);
            let response = await axios.post("https://68fb72de94ec96066026140a.mockapi.io/blogs/users", { username, email, password });
            const { data } = response;
            console.log(data)
            toast.success("Registered Successfully");
            setLoading(false);
            setTimeout(() => {
                navigate("/login");
            }, 3000);
        }

        catch (err) {
            setLoading(false)
            toast.error(err?.response?.data?.msg)
            navigate("/login")
            console.log(err)

        }
    }
    return (
        <>
            <Navbar />
            <section className="flex flex-col text-center h-screen justify-center items-center max-w-xl mx-auto px-4">
                <h2 className="text-2xl font-bold p-2">Register</h2>
                <div className="flex flex-col space-y-3 p-3 w-full"> 
                    <input type="text" placeholder="Username" className="border-2 border-blue-500 outline-blue-500 p-2 rounded-sm" onChange={(e) => setUsername(e.target.value)} />
                    <input type="email" placeholder="Email Address" className="border-2 border-blue-500 outline-blue-500 p-2 rounded-sm" onChange={(e) => setEmail(e.target.value)} />
                    <input type="Password" placeholder="Password" className="border-2 border-blue-500 outline-blue-500 p-2 rounded-sm" onChange={(e) => setPassword(e.target.value)} />
                    <button onClick={handleSubmit} className="bg-blue-300 rounded-sm p-3">
                        {loading ? "loading" : "Register"}
                    </button>
                    <div>
                        <p>If already registered, <Link to="/login" className="text-blue-500">Login</Link></p>
                    </div>
                    <Toaster position='top-right' richColors />
                </div>
            </section>
            <Footer/>
        </>
    )
}

