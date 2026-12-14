import React,{useState} from 'react'
import axios from "axios"
import toast from "react-hot-toast"
import { Navigate, useNavigate } from 'react-router-dom'

const Login = () => {
    let naigate = useNavigate()

    let [formData , setFormData]= useState({
        email:' ',
        password:' '
    })
    let {email, password} = formData

    let handleChange = (e)=>{
        let {name, value} = e.target
        setFormData({
            ...formData,
            [name]:value
        })

        // let res = await axios.get(`http://localhost:5000/Users?email=${formData.email}&password=$
        //     {formData.password}`,
        // );
        // if(res.data.length>0){
        //     console.log(res.data);

        //     toast.log(res.data);
        // }

    let handleSubmit =async(e)=>{
        e.preventDefault()
        let res = await axios.get(`http://localhost:5000/Users?email=${formData.email}&password=$
            {formData.password}`,
        );
        if(res.data.length>0){
            console.log(res.data);

            toast.log('Login Successfull');
            Navigate('/')
        } else{
            toast.error ('Login Failed')

        }


    }

    }
  return (
    <div>
        <form action="" onSubmit={handleSubmit}>
            <input type="text" onChange={handleChange} name='email' value={email} placeholder='email'  />
            <input type="text" onChange={handleChange} name='password' value={password} placeholder='password' />

        </form>
      
    </div>
  )
}

export default Login
