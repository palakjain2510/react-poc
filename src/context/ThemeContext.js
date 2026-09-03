import React, {useEffect,useState, createContext, useContext} from 'react';


const ThemeContext = createContext();

const useTheme = ()=>{
    return useContext(ThemeContext);
}

const ThemeProvider = ({children})=>{
    const [theme,setTheme] = useState();

    useEffect(()=>{
        
    })
}
