import React from 'react'

const MapDemo4 = () => {
    let students=[
        {
            
            id: 1,
            name: "Nilam",
            age: 21,
            marks: 99,
            city: "Ahmedabad",
            gender: "fimale"
        },
        {
            id: 2,
            name: "Priya",
            age: 23,
            marks: 95,
            city: "Patan",
            gender: "fimale"
        },
        {
            id: 3,
            name: "shreya",
            age: 24,
            marks: 94,
            city: "Jamnagar",
            gender: "fimale"
        }]
  return (
    <div style={{textAlign:"center"}}>
        <h1>Map Demo 4</h1>
        <table border="2" align='center' className='table table-dark'>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Marks</th>
                    <th>City</th>
                    <th>Gender</th>
                </tr>
            </thead>
            <tbody>
                {students.map((students)=>{
                    return(
                        <tr>
                            <td>{students.id}</td>
                            <td>{students.name}</td>
                            <td>{students.age}</td>
                            <td>{students.marks}</td>
                            <td>{students.city}</td>
                            <td>{students.gender}</td>
                        </tr>

                    )
                })}
            </tbody>
        </table>
      
    </div>
  )
}

export default MapDemo4
