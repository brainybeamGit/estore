import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {
    const navigate = useNavigate();

    const handleLogin = () => {
        navigate('/login')
    }
     const handleRegister = () => {
        navigate('/register')
    }

    return (
        <nav className="navbar md:navbar-expand bg-1">
            <div className="container-fluid">
                <a className="navbar-brand" href="#">Navbar</a>
                <button className="btn-icon navbar-toggler" type="button" data-bs-toggle="drawer" data-bs-target="#navbarDrawer" aria-controls="navbarDrawer" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon" aria-hidden="true"></span>
                </button>
                <dialog className="drawer drawer-end" id="navbarDrawer" aria-labelledby="navbarDrawerLabel">
                    <div className="drawer-header">
                        <h5 className="drawer-title" id="navbarDrawerLabel">Menu</h5>
                        <button type="button" className="btn-close" data-bs-dismiss="drawer" aria-label="Close"></button>
                    </div>
                    <div className="drawer-body mb-2 md:mb-0">
                        <ul className="nav navbar-nav me-auto">
                            <li className="nav-item">
                                <Link className="nav-link active" to="/">Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/about">About</Link>
                            </li>
                             <li className="nav-item">
                                <Link className="nav-link" to="/shop">Shop</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/contact">Contact</Link>
                            </li>
                        </ul>
                        <button onClick={handleLogin} className="btn btn-primary" type="button">Login</button>
                        <button onClick={handleRegister} className="btn btn-secondary" type="button">Sign Up</button>
                    </div>
                </dialog>
            </div>
        </nav>
    )
}

export default Navbar