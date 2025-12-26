import { axiosInstance } from "../config/AxiosInstance";

export const getAccData = async () => {
  try {
    let res = await axiosInstance.get("/sunglasses");

    if (res) {
      return res.data.products;
    }
  } catch (error) {
    console.log("error in calling men api", error);
    
  }
};