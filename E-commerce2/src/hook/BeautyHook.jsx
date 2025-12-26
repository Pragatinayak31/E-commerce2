import { useQuery } from "@tanstack/react-query";
import { getBeautyData } from "../apis/BeautyApi";

export const fetchBeautyData = ()=>{
    return useQuery({
        queryKey:["men"],
        queryFn: getBeautyData,
    })
} ; 