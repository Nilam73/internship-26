import React from 'react'

const MapDemo1 = () => {
    let car=["Audi","BMW","XUV","Farari"]
  return (
    <div>
      <h1>Map Demo 1</h1>
      {
        car.map((a)=>{
            return <li>{a}</li>
        })
       
      }
    </div>
  )
}

export default MapDemo1
