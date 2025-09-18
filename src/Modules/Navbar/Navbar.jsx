import React from 'react'
import "./Navbar.css"
import { Link } from 'react-router-dom'

function Navbar() {
    return (
        <nav class="navbar navbar-expand-lg">
            <div class="container-fluid">
                <Link class="navbar-brand text" to="/">Home:)</Link>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul class="navbar-nav mx-auto mb-2 mb-lg-0">
                        <li class="nav-item">
                            <a class="nav-link text">Today’s Ingredient: Swiss Chard•Day 263</a>
                        </li>

                    </ul>
                    <form class="d-flex">
                        <span class="nav-item mx-2">
                            <Link to="/about" class="nav-link text">About</Link>
                        </span>
                        <span class="nav-item mx-2">
                            <a class="nav-link text">Me</a>
                        </span>
                    </form>
                </div>
            </div>
        </nav>
    )
}

export default Navbar