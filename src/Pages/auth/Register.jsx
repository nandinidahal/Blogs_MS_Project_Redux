import React from 'react'
import Form from './compontents/Form'
import {register} from '../../../Store/authSlice'
import { useDispatch } from 'react-redux'
import {useSelector} from 'react-redux'// recaeive the value from the redux store
import STATUSES from '../../globals/status/statuses'
import { useNavigate } from 'react-router-dom'

const Register = () => {

  // const data = useSelector((state)=> state.auth
    const {status} = useSelector((state)=> state.auth
    // state // if we want touse whole store 
  // state.auth.status one awey for getting status
  )
  //  console.log(data)
  const  navigate =useNavigate()
  console.log(status)
  const dispatch= useDispatch()
  const handelRegister=(data)=>{
  dispatch(register(data))// this is trigger by usedisspatch hooks
  //check the status value
  if(status===STATUSES.SUCCESS){
    return navigate('/login')
  }
  else{
    return navigate('/register')
  }
}
  return (
    <div>
       <Form type='Register' onSubmit={handelRegister}/>
    </div>
  )
}

export default Register
