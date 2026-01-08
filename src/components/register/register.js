import React,{useState} from "react";
import "./register.css";
import axios from "axios";
const Register = () => {

const[user,setUser]=useState({
    name:"",
    email:"",
    password:"",
    reEnterPassword:""
})
const handleChange=e =>{
    const{name,value}=e.target
    setUser({
        ...user,
        [name]:value
    })

}
const register=()=>{
    const{name,email,password,reEnterPassword}=user
    if(name && email && password &&(password===reEnterPassword)){
            axios.post("http://localhost:8000/register",user)
            .then(res=>console.log(res))
    }else{
        alert("Invalid Input")
    }


}
  return (
    <div className="register">
        {console.log("User",user)}
      <h1>Register</h1>

      <input type="text" name="name" value={user.name} placeholder="Enter your Name" onChange={handleChange}/>
      <input type="email"  name="email" value={user.email}  placeholder="Enter your Email" onChange={handleChange}/>
      <input type="password"  name="password" value={user.password} placeholder="Enter your Password"onChange={handleChange} />
      <input type="password"  name="reEnterPassword" value={user.reEnterPassword}  placeholder="Confirm your Password" onChange={handleChange}/>

      <button className="button" onClick={register}>Register</button>

      <div className="or">or</div>

      <button className="button login">Login</button>
    </div>
  );
};

export default Register;
