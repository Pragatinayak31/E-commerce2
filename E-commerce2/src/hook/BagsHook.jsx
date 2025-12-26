import { useQuery } from "@tanstack/react-query";
import { getBagsData } from "../apis/BagsApi";

export const fetchBagsData = ()=>{
    return useQuery({
        queryKey:["men"],
        queryFn: getBagsData,
    })
} ; 