import "./App.css";
import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./footer";
import Dashboard from "./Dashboard";
import Student from "./Student";
import Teacher from "./Teacher";
import Classes from "./classes";
import Settings from "./settings";
import { SchoolDataProvider } from "./SchoolDataContext";

function App() {
  return (
    <SchoolDataProvider>
      <div>
        <Navbar />
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/students" element={<Student />} />
          <Route path="/student" element={<Student />} />
          <Route path="/teachers" element={<Teacher />} />
          <Route path="/teacher" element={<Teacher />} />
          <Route path="/classes" element={<Classes />} />
          <Route path="/settings" element={<Settings />} />
          <Route
            path="*"
            element={
              <p className="px-6 py-12 text-center text-slate-600">
                Page not found.
              </p>
            }
          />
        </Routes>
        <Footer />
      </div>
    </SchoolDataProvider>
  );
}

export default App;
