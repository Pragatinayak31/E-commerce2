import { configureStore } from '@reduxjs/toolkit'
import authReducer from "../Features/AuthSlice"
import errorReducer from "../Features/ErrorSlice"
import cartReducer from "../Features/CartSlice"

export const store = configureStore({
    reducer:{
        auth : authReducer,
        error : errorReducer,
        cart : cartReducer,


    }
}) 