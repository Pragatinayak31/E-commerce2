import { useQuery } from "@tanstack/react-query";
import { getMenData } from "../apis/MenApi";

export const fetchMenData = ()=>{
    return useQuery({
        queryKey:["men"],
        queryFn: getMenData,
    })
} ; 