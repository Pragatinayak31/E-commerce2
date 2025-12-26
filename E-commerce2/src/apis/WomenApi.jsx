import { axiosInstance } from "../config/AxiosInstance";

export const getWomenData = async () => {
  try {
    let res = await axiosInstance.get("/womens-dresses");

    if (res) {
      return res.data.products;
    }
  } catch (error) {
    console.log("error in calling women api", error);
    
  }
};
