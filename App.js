// import {BrowserRouter,  Route, Routes , Navigate} from "react-router-dom";
import './App.css';
import { DashPage } from './pages/DashPage';
import { Courses } from './pages/Courses';
import { Route, Routes } from 'react-router-dom';
import { GlobalProvider } from './Context/GlobalContext';
import { TotalCourses } from './pages/TotalCourses';
import { Exams } from './pages/Exams';
import { InstructorsPage } from './pages/InstructorsPage';
import { Login } from './pages/Login';
import { SignUp } from './pages/SignUp';
import { Settings } from './pages/Settings';
import AnalyticsPage from './pages/AnalyticsPage'
import { useContext } from 'react';



function App() {


  return (
    <div>
      <GlobalProvider>
            <Routes>
                <Route path='/' element={<Login/>}/>
                <Route path='signUp' element={ <SignUp/>}/>
                <Route path='dashPage' element={ <DashPage/>}/>
                <Route path='courses' element={ <Courses/>}/>
                <Route path='totalCourse' element={ <TotalCourses/>}/>
                <Route path='examsPage' element={ <Exams/>}/>
                <Route path='instructorsPage' element={ <InstructorsPage/>}/>
                <Route path='settings' element={ <Settings/>}/>
                <Route path='analyticsPage' element={ <AnalyticsPage/>}/>

                


            </Routes>
      </GlobalProvider>
   
      
       
     
     
    </div>
  );
}

export default App;
