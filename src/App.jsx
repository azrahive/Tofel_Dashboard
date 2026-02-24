import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import MockTests from './pages/MockTests';
import CourseOverview from './pages/CourseOverview';
import Courses from './pages/Courses';
import ReadingPractice from './pages/ReadingPractice';
import PracticeDashboard from './pages/PracticeDashboard';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/mock-tests" element={<MockTests />} />
        <Route path="/course-overview" element={<CourseOverview />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/reading-practice" element={<ReadingPractice />} />
        <Route path="/practice/:category" element={<PracticeDashboard />} />
        <Route path="/course/:id" element={<Courses />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;