import React from 'react'
import { Link } from 'react-router-dom'

const NetflixMovies = () => {
  let movies=[
    {
      movieid:1,
      moviename:"Dhurandhar"
    },
    {
      movieid:2,
      moviename:"Kantara"
    },
    {
      movieid:3,
      moviename:"Kill"
    }
    ]
  return (
    <div style={{textAlign:"center"}}>
        <h1>Netflix Movie</h1>
      {
        movies.map((movies)=>{
          return <li> <Link to={`/watch/${movies.moviename}`}>{movies.moviename}</Link> </li>
        })
      }
    </div>
  )
}

export default NetflixMovies
