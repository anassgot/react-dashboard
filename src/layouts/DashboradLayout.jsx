import { Link } from "react-router-dom";
import "./DashboardLayouts.css"
import Navbar from "../components/Navbar";

function DashboardLayout({ children }) {
    return(
        <div className="layout">

            <aside className="sidebar">
                <h3>Dashboard</h3>
                <nav>
                    <ul>
                        <li>
                            <Link to="/dashboard">Home</Link>
                        </li>
                    </ul>
                </nav>
            </aside>

            <main className="main">
                <Navbar />
                {children}
            </main>


        </div>
    );
}

export default DashboardLayout;