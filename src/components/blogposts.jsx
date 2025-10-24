import axios from "axios";
import { useEffect, useState } from "react"


export default function Blogposts() {
    const [blog, setBlog] = useState([]);

    useEffect(() => {
        async function fetchBlog() {
            const response = await axios.get("https://68fb72de94ec96066026140a.mockapi.io/blogs/blogs");
            const { data } = response;
            setBlog(data);
            console.log(data)
        }
        fetchBlog()
    }, []);

    return (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
            {blog.length > 0 ? blog.map((each) => (
                <div className="bg-purple-50 shadow-xs p-5 rounded-xl" key={each._id}>
                    
                    <h3 className="text-2xl font-medium">{each.title}</h3>
                    <span className="bg-purple-50 text-purple-600 p-1 rounded-sm">{each.author}</span>
                    <p className="text-justify">{each.content}</p>
                </div>
            )): <p className="text-black text-2xl text-center">Loading...</p>}
        </section>
    )
}
