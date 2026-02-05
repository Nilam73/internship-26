import React from 'react'
import { useParams } from 'react-router-dom'

const Watch = () => {
    const movieName = useParams().name

    return (
        <div style={{ textAlign: "center" }}>
            <h1>Watching.....{movieName}</h1>

        </div>
    )
}

export default Watch
