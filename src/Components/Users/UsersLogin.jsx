import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { API_BASE_URL } from "../../api/config";

const UsersLogin = () => {
  const navigate = useNavigate()
  let [usersData,setUsersData] = useState([])
  const fetchUsersApi = async () =>{
    try {
      let userApi = await axios.get(`${API_BASE_URL}/users`)
      setUsersData(userApi.data)
    } catch (error) {
      toast.error('Failed To Fetch')
    }
  };
  useEffect(()=>{
    fetchUsersApi()
  },[])

  //collect input values from users 
  let [formData,setFormData]=useState({email : "",password : ""})
  let handleInput = (e) =>{
      setFormData({
        ...formData,
        [e.target.name] : e.target.value
      })
  }
  let handleSubmit = (e) =>{
    e.preventDefault()
    let {email,password} = formData
    let user = usersData.find(elem => elem.email === email)

    if(!user){
      toast.error(`Invalid Email Address`)
    }
    else if(password === user.password){
      toast.success(`Login Success`)
      setFormData({email:"",password: ""})
      navigate('/usersportal')
    }
    else{
      toast.error(`Password is Invalid`)
    }
    
  }
  return (
    <>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="User Email Address" onChange={handleInput} name="email" value={formData.email}/>
        <input type="password" placeholder="Enter Password" onChange={handleInput} name="password" value={formData.password}/>
        <button>User Login</button>
      </form>
    </>
  );
};
export default UsersLogin;