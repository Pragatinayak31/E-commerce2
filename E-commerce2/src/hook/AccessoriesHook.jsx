import { useQuery } from "@tanstack/react-query";
import { getAccData } from "../apis/AccessoriesApi";

export const fetchAccData = ()=>{
    return useQuery({
        queryKey:["men"],
        queryFn: getAccData,
    })
} ; 