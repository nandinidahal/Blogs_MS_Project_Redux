import {configureStore} from '@reduxjs/toolkit'
import authSlice from './authSlice'

const store = configureStore({
    reducer:{
        auth:authSlice// name should be same as the authslice.js name i.e auth 
    }
})
export default store