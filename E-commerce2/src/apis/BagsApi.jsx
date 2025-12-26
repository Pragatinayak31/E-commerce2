import { axiosInstance } from "../config/AxiosInstance";

export const getBagsData = async () => {
  try {
    let res = await axiosInstance.get("/womens-bags");

    if (res) {
      return res.data.products;
    }
  } catch (error) {
    console.log("error in calling men api", error);
    
  }
};