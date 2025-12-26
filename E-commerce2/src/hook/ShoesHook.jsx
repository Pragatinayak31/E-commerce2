import { useQuery } from "@tanstack/react-query";
import { getShoesData } from "../apis/ShoesApi";

export const fetchShoesData = ()=>{
    return useQuery({
        queryKey:["men"],
        queryFn: getShoesData,
    })
} ; 