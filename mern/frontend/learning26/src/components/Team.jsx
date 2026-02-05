import React from 'react'
import { Link } from 'react-router-dom'

const Team = () => {
    let teams=["Csk","Mi","Rcb","Kkr","Rr","Srh","Dc","Pbks","Gt","Lsg"]
  return (
    <div style={{textAlign:"center"}}>
   {
    teams.map((teams)=>{
        return <li> <Link to={`/teamdetailes/${teams}`}>{teams}</Link> </li>
    })
   }
    </div>
  )
}

export default Team
