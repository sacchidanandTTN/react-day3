import { useEffect, useState } from "react";

export default function useFetch(url){
    const [data,setData] = useState(null);
    const [error,setError] = useState(null);

    useEffect(()=>{
        async function fetchData() {
            try {
                const res = await fetch(url);
                if(!res.ok){
                    throw new Error("Something went worong")
                }
                const result = await res.json();
                setData(result)
            } catch (err) {
                setError(err.message);
            }finally{
                console.log("returning from the useFetch hook");

            }
        }

        fetchData()
    },[url]);

    return {data,error};
}