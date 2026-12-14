import React from 'react'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Layout from './Pages/Layout'
import Course from './Pages/Course'
import Login from './Pages/Login'
import SignUp from './Pages/SignUp'
import "./App.css"
import ProtectedRoute from './Route/ProtectedRoute'


const App = () => {
    let myRouter = createBrowserRouter([
        {
            path:"/",
            element:<Layout/>,
            children:[
                {
                    path:"/",
                    element:  <Course/>
                       
                   
                },
                {
                    path:"Login",
                    element:<Login/>,
                },
                {
                    path:"Cart",
                    element:<Cart/> 
                        
                   
                },
                {
                    path:"Signup",
                    element:<SignUp/>,
                }
            ]
        }

    ])











  return <RouterProvider router={myRouter}></RouterProvider>
}

export default App
