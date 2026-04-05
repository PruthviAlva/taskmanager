import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";

const Navbar = () => {
    return (
        <AppBar position="static" sx={{ backgroundColor: "#1976d2" }}>
            <Toolbar variant="dense">
                <Typography variant="h6" component="div" sx={{ color: "#fff", fontWeight: 500 }}>
                    Task Manager
                </Typography>
            </Toolbar>
        </AppBar>
    );
};

export default Navbar;