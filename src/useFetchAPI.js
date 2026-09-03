import React,{useState,useEffect} from 'react';

export default function useFetchAPI(url,method='GET',postData={}){
    const [data,setData] = useState();

    useEffect(()=>{
        if(method=='GET'){
            fetch(url)
            .then((resp)=>{
                if (!resp.ok) {
                    throw new Error(`HTTP error! Status: ${resp.status}`);
                } 
                return resp.json();
            })
              .then(data=>{
                console.log("data JSON",data); 
                return setData(data)
            }).catch(err=>{console.log(err.message)})
        }else if(method=='POST'){
            fetch(url, {
                method: 'POST', // Specify the HTTP method
                headers: {
                  'Content-Type': 'application/json', 
                },
                body: JSON.stringify(postData) // Convert JavaScript object into a JSON string
              }).then((resp)=>{if (!resp.ok) {
                throw new Error(`HTTP error! Status: ${resp.status}`);
              } return resp.json()}).then(data=>setData(data)).catch(err=>{
                console.log("Error:"+err.message)
              });
        }
    },[]);

    return data;
}

export function useFetch(url,option){
    const [data,setData] = useState();
    const [error,setError] = useState("");
    const [isLoading,setIsLoading] = useState(false);

    useEffect(()=>{

        const controller = new AbortController();
        const {signal} = controller;

        const fetchData = async()=>{
            setIsLoading(true);

            fetch(url, {...option,signal})
            .then((resp)=>{
                if (!resp.ok) {
                    setError(`HTTP error! Status: ${resp.status}`)
                    throw new Error(`HTTP error! Status: ${resp.status}`);
                } 
                return resp.json()
            })
            .then(data=>{ setIsLoading(false);
                setData(data)})
            .catch(err=>{
                console.log("Error:"+err.message)
                // Ignore errors caused by aborting the request
                if (err.name !== 'AbortError') {
                    setError(err.message || 'Something went wrong');
                }
              }).finally(setIsLoading(false));
        }
        fetchData();
        return ()=>controller.abort();
    },[url,option])

    return {data,error,isLoading};

}