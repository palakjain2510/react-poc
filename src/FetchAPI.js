import React,{useState,useEffect} from 'react';
import useFetchAPI, {useFetch} from './useFetchAPI.js'

export default function FetchApi(){
    const url = 'https://jsonplaceholde.typicode.com/todos';
    // const [data,setData] = useState([]);
    // const [error,setError] = useState(null);
    // const [loading,setLoading] = useState(false);

    const data = useFetchAPI(url,"GET");
    // const {data,error,isLoading} = useFetch(url)
    useEffect(()=>{

        // setLoading(true);
        // fetch('https://jsonplaceholde.typicode.com/todos')
        //     .then(resp=>{ if(resp.status!='200' || !resp.ok){
        //         console.log(resp);
        //         setError(resp.status+': Error in fetching data');
        //         setLoading(false);
        //         return [];
        //     }
        //     return resp.json()}
        //         )
        //     .then(data=>{ setLoading(false);
        //         setData(data);
        //     console.log(data)})
        //     .catch((err)=>{
        //             setError('Error in fetching data:'+ err.message);
        //             setLoading(false);});
    },[])

//   if (isLoading) return <p>Loading data...</p>;
//   if (error) return <p>Error: {error}</p>;
  if (!data || data.length<=0) return <p>No Data</p>;

  
    return (
        <div style={{ padding: '20px' }}>
            <h1>Todos</h1>
            <table border="1" cellPadding='10' style={{borderCollapse:'collapse'}}>
                <thead>
                    <tr >
                        <th>ID</th>
                        <th>User ID</th>
                        <th>Title</th>
                        <th>Completed</th>
                    </tr>
                </thead>
                <tbody>
                    {data && data.length>0 && data.map((todo,i)=>{
                        return (<tr key={i}>
                            <th>{todo.id}</th>
                            <th>{todo.userId}</th>
                            <th>{todo.title}</th>
                            <th style={{cellPadding:'5px',backgroundColor:todo.completed?'Yes':'No'}}>{todo.completed?'Yes':'No'}</th>
                        </tr>);
                    })}
                </tbody>
                
            </table>
        </div>
    )
}