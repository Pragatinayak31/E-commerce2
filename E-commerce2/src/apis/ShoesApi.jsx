import { axiosInstance } from "../config/AxiosInstance";

export const getShoesData = async () => {
  try {
    let res = await axiosInstance.get("/mens-shoes");

    if (res) {
      return res.data.products;
    }
  } catch (error) {
    console.log("error in calling men api", error);
    
  }
};