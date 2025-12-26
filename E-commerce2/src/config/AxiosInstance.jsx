import axios from "axios";
import { toast } from "react-toastify";

export const axiosInstance = axios.create({
    baseURL:"https://dummyjson.com/products/category/"
})


axiosInstance.interceptors.response.use(
    (response)=>response,

    (error)=>{
       let {message} = error;

       if(message){
        toast.error(message)
       }
    }
    
)