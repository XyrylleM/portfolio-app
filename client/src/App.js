import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';

import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Services from './pages/Services';
import Contact from './pages/Contact';

import SignInForm from './components/Auth/SignInForm';
import SignUpForm from './components/Auth/SignUpForm';
import EducationForm from './components/forms/EducationForm';
import ProjectForm from './components/forms/ProjectForm';

import './App.css';

function App() {
  const { user, isAdmin, logout } = useAuth();

  return (
    <div className="app">
      <Navbar user={user} isAdmin={isAdmin} logout={logout} />
      <main>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects isAdmin={isAdmin} />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />

          {/* New form routes */}
          <Route path="/signin-form" element={<SignInForm />} />
          <Route path="/signup-form" element={<SignUpForm />} />
          <Route path="/education" element={<EducationForm />} />
          <Route path="/project" element={<ProjectForm />} />

          {/* Redirect invalid routes */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
