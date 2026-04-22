import{createSlice} from '@reduxjs/toolkit'
import axios from 'axios'
import STATUSES from '../src/globals/status/statuses'

const authSlice = createSlice({
    name:'auth' ,// slice name
    initialState:{
        // username:null,
        // email:null,
        // password:null
        user:null,
        token:null,
        status:null
    },
    reducers:{  /// reducers  helping hand to make action 
        setStatus(state,action){
            state.status=action.payload
        },
        setUser(state,action){
            state.user=action.payload
        },
        setToken(state,action){
            state.token=action.payload
        }
    }
})

export const {setStatus, setUser , setToken}= authSlice.actions// making actions this is need to call

export default authSlice.reducer


export function register(data){
    return async function registerThunk(dispatch){// name should be same as function i.e register here 
        dispatch(setStatus(STATUSES.LOADING))// if you want to call action then we have to call disptch
        try {
            const response= await axios.post('https://react30.onrender.com/api/user/register',data)
        if(response.status===201){
            dispatch(setUser(data))
            dispatch(setStatus(STATUSES.SUCCESS))
        }
        else{
            dispatch(setStatus(STATUSES.ERROR))

        }
            
        } catch (error) {
            dispatch(setStatus(STATUSES.ERROR))
        }
    }
}



export function login(data){
    return async function loginThunk(dispatch){// name should be same as function i.e register here 
        try {
            const response=await axios.post('https://react30.render.com/api/user/login',data)
            if(response.status===200 && response.data.token){
                 dispatch(setToken(response.data.token))
                dispatch(setStatus(STATUSES.SUCCESS))
            }
            else{
                  dispatch(setStatus(STATUSES.ERROR))
        }
        } catch (error) {
              dispatch(setStatus(STATUSES.ERROR))
        }
    }
}
// dispatch(register())