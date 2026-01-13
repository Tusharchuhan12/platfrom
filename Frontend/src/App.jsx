import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

import Header from "./components/Header.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import PostGig from "./pages/PostGig.jsx";
import GigDetail from "./pages/GigDetail.jsx";

const App = () => {
  const { user } = useSelector(state => state.auth);

  // Protected Route
  const PrivateRoute = ({ children }) => {
    return user ? children : <Navigate to="/login" />;
  };

  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
        <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />
        <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/post-gig" element={<PrivateRoute><PostGig /></PrivateRoute>} />
        <Route path="/gig/:id" element={<PrivateRoute><GigDetail /></PrivateRoute>} />
      </Routes>
    </Router>
  );
};

export default App;
