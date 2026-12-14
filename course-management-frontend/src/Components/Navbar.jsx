import React from 'react'
import { Link } from "react-router-dom"
import { userContextContainer} from "../context/UserContext"

const Navbar = () => {
    let {user, logout} = useContext(userContextContainer)
    console.log(user)
  return (
    <div>
    <div className="logo">
        <span>Course</span>
        <span>DCL</span>
        </div>
        <nav className="flex gap-20">
            <Link to="/">Course</Link>
            <Link to="/">Cart</Link>
            <Link to="/">Signup</Link>
            <Link to="/">Login</Link>


            {user?<button onClick={logout} 
            className="bg-red-500 px-5 rounded-2x1">Logout</button>:<link to="/login">Login</link>}

            { user && <div className="h-[40px] w-[50px] rounded-full bg-amber-500 flex items-center">{user?.username.charAt(0)}</div>}
            
            </nav>    
      
    </div>
  )
}

export default Navbar
