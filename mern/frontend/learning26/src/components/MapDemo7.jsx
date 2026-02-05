import React from 'react'

const MapDemo7 = () => {
     let student = [{
        id: 1,
        name: "Jay",
        city: "Surat",
        age:20,
        grade: "A",
        gender: "male"
    }
        , {
        id: 2,
        name: "Harsh",
        age:15,
        city: "Himatnagar",
        grade: "B",
        gender: "male"
    }
        , {
        id: 3,
        name: "Kaushik",
        age:10,
        city: "idar",
        grade: "C",
        gender: "male"
    },
    {

        id: 4,
        name: "Anjali",
        age:23,
        city: "idar",
        grade: "C",
        gender: "female"

    },
    {
        id: 5,
        name: "Radha",
        age:19,
        city: "Vadodara",
        grade: "D",
        gender: "female"


    }
    ]
  return (
    <div style={{textAlign:"center"}}>
            <h1>Map Demo 7</h1>
            <table border="2" align='center' className='table table-dark'>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>City</th>
                        <th>Grade</th>
                        <th>Gender</th>
                    </tr>
                </thead>
                <tbody>
                    {student.map((student)=>{
                        return(
                            <tr>
                                <td>{student.id}</td>
                                <td>{student.name}</td>
                                <td style={{textAlign:student.age>20 && "start"}}>{student.age}</td>
                                <td style={{color:student.city =="Himatnagar" && "blue" }}>{student.city}</td>
                                <td style={{backgroundColor:student.grade == "C" && "white",color:student.grade == "C" && "black"}}>{student.grade}</td>
                                <td style={{backgroundColor:student.gender=="male" && "red"}}>{student.gender}</td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>

        </div>
  )
}

export default MapDemo7
