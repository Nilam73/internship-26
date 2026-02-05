import React from 'react'

const MapDemo9 = () => {
    let teacher = [
        {
            t_id: 1,
            name: "bhumika",
            subj: "english",
            qulification: "B.com",
            experience: 15,
            city: "palanpur"


        },
        {
            t_id: 2,
            name: "mina",
            subj: "maths",
            qulification: "B.ed",
            experience: 10,
            city: "surat"


        },
        {
            t_id: 3,
            name: "ankita",
            subj: "maths",
            qulification: "B.com",
            experience: 10,
            city: "vadodara"

        },
        {
            t_id: 4,
            name: "Mahesh",
            subj: "science",
            qulification: "B.ed",
            experience: 20,
            city: "navsari"

        },
        {
            t_id: 5,
            name: "suman",
            subj: "gujarati",
            qulification: "B.ed",
            experience: 10,
            city: "surat"

        }
    ]
    return (
        <div style={{textAlign:"center"}}>
            <h1>Map Demo 9</h1>
            <table border="2" align='center' className='table table-dark'>
                <thead>
                    <tr>
                        <th>Teacher ID</th>
                        <th>Name</th>
                        <th>Subject</th>
                        <th>Qulification</th>
                        <th>Experience</th>
                        <th>City</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        teacher.map((teacher)=>{
                            return (
                                <tr>
                                    <td>{teacher.t_id}</td>
                                    <td>{teacher.name}</td>
                                    <td style={{backgroundColor:teacher.subj=="maths" && "white",color:teacher.subj == "maths" && "black"}}>{teacher.subj}</td>
                                    <td style={{background:teacher.qulification == "B.com" && "green"}}>{teacher.qulification}</td>
                                    <td style={{color:teacher.experience >15 && "blue"}}>{teacher.experience}</td>
                                    <td style={{textDecoration:teacher.city =="surat" && "4px green underline"}}>{teacher.city}</td>
                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>
        </div>
    )
}

export default MapDemo9
