import{createSlice} from '@reduxjs/toolkit'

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