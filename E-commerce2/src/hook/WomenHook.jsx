import { useQuery } from "@tanstack/react-query";
import { getWomenData } from "../apis/WomenApi";

export const fetchWomenData = ()=>{
    return useQuery({
        queryKey:["women"],
        queryFn: getWomenData,
    })
}