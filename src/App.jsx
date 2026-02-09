import { useState } from 'react'
import './App.css'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './Home'
import Leaderboard from './leaderboard'
import New from './New'


function App() {

  return (
    <>
      <div className='container'>
        <div className='nav'>
          <ul>
            <li><Link to={"/"} >Home</Link></li>
            <li><Link to={"/leaderboard"}>Leaderboard</Link></li>
            <li><Link to={"/new"}>New</Link></li>
          </ul>
        </div>
      </div>
      <Routes>
        <Route path="/" exact element={<Home />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/new" element={<New />} />
      </Routes>
    </>
  )
}

export default App
