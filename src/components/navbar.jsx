import { useEffect, useState } from "react"
import {Link, useNavigate, useLocation} from "react-router-dom"
import { toast } from "sonner";
import {FaUser} from "react-icons/fa6";

export default function Navbar() {
  const [data, setData] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  useEffect(() => {
    try{
      const userData = localStorage.getItem("user");
      setData(JSON.parse(userData));
    }
    catch(err){
      console.log(err);
      toast.error("something went wrong")
    }
  }, []);

  const handleLogout = () =>{
    localStorage.removeItem("user");
    toast.info("Logged out")
    navigate("/login");
  }

  return (
    <header className="bg-blue-900 flex justify-center p-4 sticky top-0">
        <nav className="flex w-[90%] items-center justify-between">
            <h3 className="text-base md:text-2xl text-white font-semibold">HannyB Blog</h3>
            <div className="flex space-x-3 items-center text-sm md:text-xl">
                {location.pathname === "/" && (
                  <>
                    <Link to="/create-blog" className="hover:underline text-white">Create blog</Link>
                    {data ? <div className="flex flex-col items-center">
                            <FaUser className="text-4xl text-amber-50 bg-blue-500 pt-1 pb-0 rounded-3xl inline gap-2 mx-2 text-center"/>
                            <p className="text-sm text-white italic ">{data.email}</p>
                        </div> : 
                        <><Link to="/register" className="hover:underline text-white">Register</Link>
                        <span>/</span>
                        <Link to="/login" className="hover:underline text-white">Login</Link></>}
                {data && <button onClick={handleLogout} className="bg-red-50 border border-red-50 rounded p-2 text-red-500 cursor-pointer">Logout</button>} 
                  </>
                )}

                {location.pathname === "/login" && (
                  <>
                    <Link to="/" className="hover:underline text-white">Home</Link>
                    <Link to="/register" className="hover:underline text-white">Register</Link>
                  </>
                )}

                {location.pathname === "/register" && (
                  <>
                    <Link to="/" className="hover:underline text-white">Home</Link>
                    <Link to="/login" className="hover:underline text-white"></Link>
                  </>
                )}

                {location.pathname === "/create-blog" && (
                  <>
                    <Link to="/" className="hover:underline text-white">Home</Link>
                    <Link to="/register" className="hover:underline text-white">Register /</Link>
                    <Link to="/login" className="hover:underline text-white">Login</Link>
                  </>
                )}
                {/* <Link to="/create-blog" className="hover:underline">Create blog</Link> */}
                {/* {data ? <div className="flex flex-col items-center">
                            <FaUser className="text-4xl text-amber-50 bg-blue-500 pt-1 pb-0 rounded-3xl inline gap-2 mx-2 text-center"/>
                            <p className="text-sm">{data.email}</p>
                        </div> : 
                        <Link to="/register" className="hover:underline">Register</Link>}
                {data && <button onClick={handleLogout} className="bg-red-50 border border-red-50 rounded p-2 text-red-500 cursor-pointer">Logout</button>} */}
            </div>
        </nav>
    </header>
  )
}
