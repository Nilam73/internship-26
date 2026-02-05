import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <nav class="navbar navbar-expand-lg navbar-light bg-secondary ">
            <a class="navbar-brand " style={{color:"#aa262d", fontFamily:"sans-serif"}} href="#">Netflix</a>
            <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>

            <div class="collapse navbar-collapse" id="navbarSupportedContent">
                <ul class="navbar-nav mr-auto">
                    <li class="nav-item active">
                        <Link class="nav-link" to="/netflixhome"> Home <span class="sr-only">(current)</span></Link>
                    </li>
                    <li class="nav-item">
                        <Link class="nav-link" to="/netflixshow">TV Shows</Link>
                    </li>
                    <li class="nav-item">
                        <Link class="nav-link" to="/netflixmovies">Movies</Link>
                    </li>
                    <li class="nav-item">
                        <Link class="nav-link" to="/netflixnew">New & Popular</Link>
                    </li>
                    <li class="nav-item">
                        <Link class="nav-link" to="/netflixmylist">My list</Link>
                    </li>
                    <li class="nav-item">
                        <Link class="nav-link" to="/netflixprofile">Profile</Link>
                    </li>
                     <li class="nav-item">
                        <Link class="nav-link" to="/teams">Indian Teams</Link>
                    </li>
                                        
                </ul>
               
            </div>
        </nav>
    )
}

export default Navbar
