import React from 'react';

// CSS
import "../styles/Navbar.css";

function Navbar({ click }) {
    return (
        <div className='Navbar'>
            <nav>
                <a href="#" style={{ display: "flex" }}>
                    <img src="/logo.svg" alt="Decymber" style={{ width: 184 }} />
                </a>
                <ul>
                    <li><a href="#features">Solutions</a></li>
                    <li><a href="#solutions">Services</a></li>
                    <li><a href="#team">Approach</a></li>
                    <li><a href="https://lab.decymber.com/">Labs</a></li>
                    <li><a href="#faq">FAQ</a></li>
                </ul>
                <div className="toggle">
                    <a href="#join" className="wait">Contact us</a>
                    <button type="button" className="menu-toggle" aria-label="Toggle navigation" onClick={click}>☰</button>
                </div>
            </nav>
        </div>
    )
}

export default Navbar
