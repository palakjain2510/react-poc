import React, {useState} from 'react';

export default function ArrayState(){
    const [item, setItem] = useState(['apple','bannana']);
    const updateItem =()=>{
        setItem([...item,"orange"]);
        //not like 
        //item.push('orange')
        //setItem(item);
    }
    return (
        <>
            <button onClick={updateItem}>Add Orange</button>
            <ul>
                {item.map((val,key)=>{
                    return (<li key={key}>{val}</li>)
                })}
            </ul>
        </>
    )
}