import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../features/auth/authSlice.js";

const Header = () => {
    const { user } = useSelector(state => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
    };

    return (
        <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
            <h1 className="font-bold text-xl">
                <Link to="/">GigFlow</Link>
            </h1>
            <nav className="space-x-4">
                {user ? (
                    <>
                        <span>{user.name}</span>
                        <button className="bg-white text-blue-600 px-3 py-1 rounded" onClick={handleLogout}>
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="hover:underline">Login</Link>
                        <Link to="/register" className="hover:underline">Register</Link>
                    </>
                )}
            </nav>
        </header>
    );
};

export default Header;
