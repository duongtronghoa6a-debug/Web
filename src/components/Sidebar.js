import React from "react";
import "./Sidebar.css";

const Sidebar = () => {
    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <span className="home-icon">🏠</span>
            </div>
            <div className="sidebar-content">
                <h3>Special title treatment</h3>
            </div>
        </div>
    );
};

export default Sidebar;
