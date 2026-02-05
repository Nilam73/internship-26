import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import HeaderComponent from './components/HeaderComponent';
import FooterComponent from './components/FooterComponent';
import ContentComponent from './components/ContentComponent';
import MapDemo1 from './components/MapDemo1';
import MapDemo2 from './components/MapDemo2';
import MapDemo3 from './components/MapDemo3';
import MapDemo4 from './components/MapDemo4';
import MapDemo5 from './components/MapDemo5';
import MapDemo6 from './components/MapDemo6';
import MapDemo7 from './components/MapDemo7';
import MapDemo8 from './components/MapDemo8';
import MapDemo9 from './components/MapDemo9';
import MapDemo10 from './components/MapDemo10';
import { Route, Routes } from 'react-router-dom';
import NetflixMovies from './components/NetflixMovies';
import NetflixHome from './components/NetflixHome';
import NetflixShow from './components/NetflixShow';
import Navbar from './components/Navbar';
import HomeComponet from './components/HomeComponet';
import NetflixNew from './components/NetflixNew';
import NetflixMyList from './components/NetflixMyList';
import NetflixProfile from './components/NetflixProfile';
import ErrorNotFound from './components/ErrorNotFound';
import Watch from './Watch';
import Team from './components/Team';
import TeamDetailes from './TeamDetailes';

// import './App.css'

function App() {


  return (
    <div>
      <Navbar></Navbar>
      <Routes>
        <Route path="/netflixmovies" element={<NetflixMovies />} ></Route>
        <Route path='/netflixhome' element={<NetflixHome />}></Route>
        <Route path='/netflixshow' element={<NetflixShow />}></Route>
        <Route path='/netflixnew' element={<NetflixNew />}></Route>
        <Route path='/netflixmylist' element={<NetflixMyList/>}></Route>
        <Route path='/netflixprofile' element={<NetflixProfile/>}></Route>
        <Route path='/*' element={<ErrorNotFound/>}></Route>
        <Route path='/watch/:name' element={<Watch/>}></Route>
        <Route path='/' element={<HomeComponet />}></Route>
        <Route path='/teamdetailes/:name' element={<TeamDetailes/>}></Route>
        <Route path='/teams' element={<Team/>}></Route>
        
      </Routes>
      {/* <MapDemo10></MapDemo10> */}
      {/* <MapDemo9></MapDemo9>
    <MapDemo8></MapDemo8>
     <MapDemo7></MapDemo7>
    <MapDemo6></MapDemo6> */}
      {/* <MapDemo5></MapDemo5> */}
      {/* <MapDemo4></MapDemo4> */}
      {/* <MapDemo3></MapDemo3> */}
      {/* <MapDemo2></MapDemo2> */}
      {/* <MapDemo1></MapDemo1> */}
      {/* <HeaderComponent></HeaderComponent> */}
      {/* <ContentComponent></ContentComponent>   */}
      {/* <FooterComponent></FooterComponent> */}

    </div>
  )
}

export default App
