import React from 'react'
import {BrowserRouter,Routes,Route,Navigate} from 'react-router-dom';
import GoogleLogin from './components/GoogleLogin';
import Dashboard from './components/Dashboard';
import PageNotFound from './components/PageNotFound';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/login' element={<GoogleLogin/>}></Route>
        <Route path='/' element={<Navigate to={'/login'}/>}></Route>
        <Route path='/dashboard' element={<Dashboard/>}></Route>
        <Route path='*' element={<PageNotFound/>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
