import React from "react";
import Form from "./compontents/Form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const {user, status} =useSelector((state)=>state.auth)
  const  navigate =useNavigate()
  // console.log(status)
  const dispatch= useDispatch()
  const handelLogin=(data)=>{
  dispatch(login(data))// this is trigger by usedisspatch hooks
  //check the status value
  if(status===STATUSES.SUCCESS){
    return navigate('/')
  }
  else{
    return navigate('/login')
  }
}
  console.log(user)

  return (
    <>
    
    <Form type='Login' onSubmit={handelLogin} user={user}/>
    </>
  );
};

export default Login;
