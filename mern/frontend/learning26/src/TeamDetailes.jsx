import React from 'react'
import { useParams } from 'react-router-dom'

const TeamDetailes = () => {
     const teams=useParams().name
  return (
    <div style={{ textAlign: "center" }}>
       <h1>Playing...{teams} </h1>
    </div>
  )
}

export default TeamDetailes
