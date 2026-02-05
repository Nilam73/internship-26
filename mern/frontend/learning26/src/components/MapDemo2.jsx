import React from 'react'

const MapDemo2 = () => {
    let user = [
        {
            id: 1,
            name: "Nilam",
            age: 20,
            gender: "Femail"
        },
        {
            id: 2,
            name: "Priya",
            age: 21,
            gender: "Femail"
        },
        {
            id: 3,
            name: "Sreya",
            age: 24,
            gender: "Femail"
        }
    ]
    return (
        <div>
            <h1>Map Demo 2</h1>
            {
                user.map((user) => {
                    return <li>{user.id}--{user.name}--{user.age}--{user.gender}</li>
                })
            }
        </div>
    )
}

export default MapDemo2
