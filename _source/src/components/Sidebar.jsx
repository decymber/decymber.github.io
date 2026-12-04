import React from 'react';

// CSS
import "../styles/Sidebar.css";

function Sidebar({ effect, click }) {
    return (
        <div className={effect ? "Sidebar show" : "Sidebar"} hidden={!effect}>
            <ul>
                <li><a href="#features" onClick={click}>Solutions</a></li>
                <li><a href="#solutions" onClick={click}>Services</a></li>
                <li><a href="#team" onClick={click}>Approach</a></li>
                <li><a href="https://lab.decymber.com/" onClick={click}>Labs</a></li>
                <li><a href="#faq" onClick={click}>FAQ</a></li>
            </ul>
        </div>
    )
}

export default Sidebar
