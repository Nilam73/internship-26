import React from 'react'

const MapDemo5 = () => {
     let students=[
        {
            
            id: 1,
            name: "Nilam",
            age: 21,
            marks: 99,
            city: "Ahmedabad",
            gender: "female"
        },
        {
            id: 2,
            name: "Priya",
            age: 23,
            marks: 95,
            city: "Patan",
            gender: "female"
        },
        {
            id: 3,
            name: "shreya",
            age: 24,
            marks: 94,
            city: "Jamnagar",
            gender: "female"
        }]
  return (
    <div style={{textAlign:"center"}}>
           <h1>Map Demo 5</h1>
        <table border="2" align='center' className='table'>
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
                        <tr  >
                            <td>{students.id}</td>
                            <td>{students.name}</td>
                            {/* <td style={{color:students.age>21 ?"red":"black"}}>{students.age}</td> */}
                            <td style={{color:students.age>21 && "red"}}>{students.age}</td>
                            <td style={{background:students.marks>95 ? "yellow":"white"}}>{students.marks}</td>
                            <td>{students.city}</td>
                            <td style={{background:students.gender=="female" && "pink"}}>{students.gender}</td>
                        </tr>

                    )
                })}
            </tbody>
        </table>
    </div>
  )
}

export default MapDemo5
