import React from 'react'
import profile from '../assets/image/profile.jpg'


export default function ContentComponent() {
    var year = 2026;
    var title = "React js";
    var isAvailable = true;
    var student = {
        name: "Nilam",
        age: 20,
        city: "Ahmedabad"
    }
    return (
        <div style={{ backgroundColor: "white", border: "1px solid black", minHeight: "400px", width: "100%", height: "auto", padding: "5px", margin: "2px" }}>
            <img src={profile} alt="Profile" width='100px' />
            
           <h1>Hello</h1>
            <h2>title:{title}</h2>
            <h2>Available???{isAvailable == true ? "true" : "false"}</h2>
            <h2>Name:{student.name}</h2>
            <h2>Age:{student.age}</h2>
            <h2>City:{student.city}</h2>

        </div>
    )
}
