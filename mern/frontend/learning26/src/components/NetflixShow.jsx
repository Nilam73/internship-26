import React from 'react'
import { Link } from 'react-router-dom'

const NetflixShow = () => {
  return (
    <div style={{textAlign:"center"}}>
      <h1>Netflix TV & Show</h1>
      {/* <li>MoneyHeist</li>
      <li>BREKING BAD</li>
      <li>Stanger Things</li> */}
    <li><Link to="/watch/moneyheist">Money Heist</Link></li>  
    <li><Link to="/watch/brekingbad ">BREKING BAD</Link></li>
     <li><Link to="/watch/stangerthings">Stanger Things</Link></li>

    </div>
  )
}

export default NetflixShow
