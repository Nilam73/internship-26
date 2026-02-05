import React from 'react'

const MapDemo6 = () => {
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
            <h1>Map Demo 6</h1>
            <table border="2" align='center' className='table'>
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
                                <td style={{backgroundColor:student.age>15 && "pink"}}>{student.age}</td>
                                <td style={{color:student.city =="idar" && "red" }}>{student.city}</td>
                                <td style={{backgroundColor:student.grade == "A" && "blue"}}>{student.grade}</td>
                                <td style={{textAlign:student.gender=="male" && "start"}}>{student.gender}</td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>

        </div>
    )
}

export default MapDemo6
