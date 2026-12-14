import axios from 'react';
import React,{ use,useState} from 'react';
import { useNavigate } from 'react-router-dom';
import { v4 as randomId } from 'uuid';

const SignUp = () => {
    let navigate =useNavigate()
    let [formData , setFormData]= useState({
        // id:randomId(),
        username:"",
        email:"",
        password:"",
        confirmPassword:"",
    });
    let { username, password,confirmPassword,email}= formData;

    let handleChange = (e) =>{
        let {name , value}= e.target;
        setFormData({...formData, [name]:value})
    }

    let handleSubmit = (e)=>{
        e.preventDafult()
        let payload ={
            ...formData,
            id: randomId()
        }

        let alreadyExist=  axios.get(`http://localhost:5000/Uers? email=${formData.email}`) // await
        if(alreadyExist.data.length>0){
            toast.error('User Already Exists')
        } else {
            let res =  axios.post('http://localhost:5000/Uers',formData);   //await
        }





        
        let res =  axios.post ('http://localhost:5000/courses', //awiat
            formData)
            console.log(res);
        if (res.status == 201){
            toast.success('User Created Successfully')
            navigate('/')
        } else{
            toast.error('Cannot create the user')
        }
    }
  return (
    <div>
        <form action="" onSubmit={handleSubmit}>
            <input type="text" onChange={handleChange} value={username} name='username' placeholder='username'/>
            <input type="text" onChange={handleChange} value={email} name='email' placeholder='email'/>
            <input type="text" onChange={handleChange}value={password} placeholder='password' name='password'/>
            <input type="text" onChange={handleChange} value={confirmPassword} placeholder='confirmpassword' name='confirmpassword'/>
            <button>Submit</button>
        </form>
      
    </div>
  )
}

export default SignUp
