import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import DashboardLayout from "./layouts/DashboradLayout";
function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login/>} />
                <Route path="/dashboard" element={
                    <DashboardLayout>
                        <Dashboard/>
                    </DashboardLayout>
                    } 
                    />
            </Routes>
        </BrowserRouter>
    );
}

export default App;