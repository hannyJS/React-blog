import axios from 'axios';
import React, {useEffect, useState} from "react";

export default function Content(){
    // const [login, setLogin] = useState(false);
    // const changeStatus = ()=> {
    //     setDate(!login)
    // }
    const [data, setData] = useState([])
    useEffect(() => {
        async function fetchData() {
            let response = await axios.get("https://jsonplaceholder.typicode.com/posts");
            console.log(response.data)
            setData(response.data);
        }
        fetchData();
    }, [])
    return (
        <main>
            {/* {
            login? <button onClick = {changeStatus}>Logout</button>: 
            <button onClick = {changeStatus}>Login</button>
            } */}
            <h3>Our Data</h3>
            <div className="datafetched">
                {
                    data.length > 0 ? data.map((each) => (
                        <div className="">
                            <h3>{each.title}</h3>
                            <p>{each.body}</p>
                        </div>
                    )): <p>Loading...</p>
                }
            </div>

        </main>
    )
};