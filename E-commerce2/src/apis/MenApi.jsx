import { axiosInstance } from "../config/AxiosInstance";

export const getMenData = async () => {
  try {
    let res = await axiosInstance.get("/mens-shirts");

    if (res) {
      return res.data.products;
    }
  } catch (error) {
    console.log("error in calling men api", error);
    
  }
};