import "./Navbar.css";
function Navbar() {
    return (
        <div className="navbar">
            <h2>Dashboard</h2>
            <div className="nav-right">
                <span className="user">Anas</span>
                <button className="logout">Logout</button>
            </div>
        </div>

    );
}

export default Navbar;