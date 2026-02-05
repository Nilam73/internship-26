import React from 'react'

const MapDemo8 = () => {
    let childern = [{
        rollno: 10,
        name: "prit",
        subj: "maths",
        std: 9,
        age: 20,
        gender: "male",
    },
    {
        rollno: 20,
        name: "prity",
        subj: "science",
        std: 9,
        age: 20,
        gender: "female",

    },
    {
        rollno: 30,
        name: "priyanka",
        subj: "sociale science",
        std: 9,
        age: 20,
        gender: "male",
    },
    {
        rollno: 40,
        name: "priya",
        subj: "maths",
        std: 9,
        age: 20,
        gender: "female",
    },
    {
        rollno: 50,
        name: "prince",
        subj: "biology",
        std: 9,
        age: 20,
        gender: "male",
    }
    ]
    return (
        <div style={{ textAlign: "center" }}>
            <h1>Map Demo 8</h1>
            <table border="3" align='center' className='table table-dark'>
                <thead>
                    <tr>
                        <th>Roll NO</th>
                        <th>Name</th>
                        <th>Subject</th>
                        <th>Std</th>
                        <th>Age</th>
                        <th>Gender</th>

                    </tr>
                </thead>
                <tbody>
                    {childern.map((childern) => {
                        return (
                            <tr>
                                <td style={{color:childern.rollno >30 && "red"}}>{childern.rollno}</td>
                                <td style={{backgroundColor:childern.name =="priyanka" && "green"}}>{childern.name}</td>
                                <td style={{backgroundColor:childern.subj == "maths" && "Blue"}}>{childern.subj}</td>
                                <td>{childern.std}</td>
                                <td>{childern.age}</td>
                                <td style={{textDecoration:childern.gender == "female" && "3px pink underline "}}>{childern.gender}</td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>

        </div>
    )
}

export default MapDemo8
