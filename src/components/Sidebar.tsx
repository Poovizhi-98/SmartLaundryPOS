import { Link } from "react-router-dom";
import { Dashboard, ShoppingCart, AccountBalance, Settings, Home } from "@mui/icons-material";

const Sidebar = () => {
    return (
        <div
            style={{
                width: 150,
                height: "94vh",
                background: "#1e293b",
                color: "white",
                padding: 20
            }}
        >
            <h2>SalonPOS</h2>

            <div style={{ marginTop: 30, display: "flex", flexDirection: "column", gap: 20 }}>
                <Link to="/" style={{ color: "white" }}>
                   <Home /> Home
                </Link>
                <Link to="/dashboard" style={{ color: "white" }}>
                    <Dashboard /> Dashboard
                </Link>

                <Link to="/orders" style={{ color: "white" }}>
                    <ShoppingCart /> Orders
                </Link>

                <Link to="/ledger" style={{ color: "white" }}>
                    <AccountBalance /> Ledger
                </Link>

                <Link to="/settings" style={{ color: "white" }}>
                    <Settings /> Settings
                </Link>
            </div>
        </div>
    );
};

export default Sidebar;