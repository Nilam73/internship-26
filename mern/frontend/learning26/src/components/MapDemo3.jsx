import React from 'react'

const MapDemo3 = () => {
    let student = [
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
        }
    ]
    return (
        <div style={{ textAlign: "center" }}>
            <h1>Map Demo3</h1>
            <table border="2"  align='center' >
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>MArks</th>
                        <th>City</th>
                        <th>Gender</th>
                    </tr>
                </thead>
                <tbody>
                    {student.map((student) => {
                        return (
                            <tr>
                                <td>{student.id}</td>
                                <td>{student.name}</td>
                                <td>{student.age}</td>
                                <td>{student.marks}</td>
                                <td>{student.city}</td>
                                <td>{student.gender}</td>
                            </tr>)

                    })}
                </tbody>
            </table>
        </div>
    )
}

export default MapDemo3
