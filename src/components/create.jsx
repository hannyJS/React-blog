import { useEffect, useState } from "react"
import Navbar from "./navbar";
import axios from "axios"
import { toast, Toaster } from "sonner";
import {useNavigate } from "react-router-dom";

export default function Create() {
  const [title, setTitle] = useState("");
  const [content, setContent] =useState("");
  const [author, setAuthor] = useState("")
  const navigate = useNavigate();
  useEffect(() => {
    const username = localStorage.getItem("username");
    const authtoken = localStorage.getItem("authtoken");

    if (!username || !authtoken) {
      toast.error("You must be logged in to create a post!");
      navigate("/login");
    } else {
      setAuthor(username)
    }
  }, [navigate])

  const handleButton = async () => {
    const username = localStorage.getItem("username");
    const authtoken = localStorage.getItem("authtoken");
    // console.log(token)
    if(!username || !authtoken){
      toast.error("Login First!")
      navigate("/login")
    }

    if (!title.trim() || !author.trim() || !content.trim()) {
      toast.error("All fields are required!");
      return;
    }
    
    try {
      let response = await axios.post("https://68fb72de94ec96066026140a.mockapi.io/blogs/blogs", { title, author, content }, {
        headers:{
          "Content-Type": "application/json"
        }
        
      })
      const { data } = response;
      console.log(data);
      toast.success("Blog created sucsessfully!")
      navigate("/")
    }
    catch(err){
      console.log(err.response.data.msg);
      toast.error("Failed to create blog!");
    }
  } 

  return (
    <>
      <Navbar/>
    <div className="flex flex-col text-center h-screen justify-center items-center shadow-sm">
      <h3 className="text-2xl font-bold p-3">Create your blog post</h3>
      <div className="flex flex-col space-y-3">
        <input type="text" name="" id="" placeholder="Username" className="border-2 border-blue-500 w-xl outline-blue-500 p-2 rounded-sm" required onChange={(e) => setAuthor(e.target.value)}/>
        <input type="text" name="" id="" placeholder="Enter your blog topic" className="border-2 border-blue-500 w-xl outline-blue-500 p-2 rounded-sm" required onChange={(e) => setTitle(e.target.value)}/>
        <textarea cols="60" className="border-2 border-blue-500 w-xl outline-blue-500 p-2 rounded-sm text-gray-600" required onChange={(e)=> setContent(e.target.value)}>Write your blog</textarea>
        <button className="bg-blue-500 p-2 rounded-sm" onClick={handleButton}>Create </button>
      </div>
      <Toaster position="top-right" richColors/>
    </div>
    </>
  )
}
