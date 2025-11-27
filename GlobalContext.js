import { createContext } from "react";
import { CourseProvider } from '../Context/CourseContext';
// import { LogContextProvider } from "./LogContext";


export const GlobalContext = createContext()


export const GlobalProvider = ({children}) => (
   <CourseProvider>
     {/* <LogContextProvider> */}
            {children}
        {/* </LogContextProvider> */}
   </CourseProvider>
       
)