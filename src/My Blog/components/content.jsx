import axios from 'axios';
import React, {useEffect, useState} from "react";

export default function Content(){
    const [data, setBlog] = useState([])
    useEffect(() => {
        async function fetchData() {
            let response = await axios.get("https://blog-api-jvhs.Onrender.com/api/blogs");
            console.log(response.data)
            setBlog(response.data);
        }
        fetchData();
    }, [])
    return (
        <main>
            <div className="datafetched">
                {
                    data.length > 0 ? data.map((each) => (
                        <div className="">
                            <h3>{each.title}</h3>
                            <p>{each.body}</p>
                        </div>
                    )): <p>Loading....</p>
                }
            </div>

        </main>
    )
};
