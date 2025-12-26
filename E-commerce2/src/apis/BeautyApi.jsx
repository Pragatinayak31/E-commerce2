import { axiosInstance } from "../config/AxiosInstance";

export const getBeautyData = async () => {
  try {
    let res = await axiosInstance.get("/beauty");

    if (res) {
      return res.data.products;
    }
  } catch (error) {
    console.log("error in calling men api", error);
    
  }
};