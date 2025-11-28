import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import CreatePost from "./pages/CreatePost.jsx";
import PostView from "./pages/PostView.jsx";
import Footer from "./components/Footer";
import ProfilePage from "./pages/ProfilePage";
import AdminDashboard from "./pages/AdminDashBoard.jsx";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
     <Router>
  <Navbar />

  {/* All Pages */}
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/create" element={<CreatePost />} />
    <Route path="/post/:id" element={<PostView />} />
    <Route path="/profile" element={<ProfilePage />} />
    <Route path="/admin" element={<AdminDashboard />} />

  </Routes>

  <Footer />   {/* <-- Add Footer */}
</Router>

      
    </AuthProvider>
  );
}

export default App;
