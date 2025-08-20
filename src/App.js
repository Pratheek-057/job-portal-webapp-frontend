import './App.css';
import AllPosts from './components/AllPosts';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Create from './components/Create';
import Navbar from './components/Navbar';
import Edit from './components/Edit';
import ViewJob from './components/ViewJob';
import Login from './components/Login';
import Register from './components/Register';
import Applicants from './components/Applicants'; // 👈 NEW

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path='/' element={<AllPosts/>}/>
          <Route path="/create" element={<Create />} />
          <Route path="/edit" element={<Edit />} />
          <Route path="/view/:id" element={<ViewJob />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/applicants/:id" element={<Applicants />} /> {/* 👈 NEW */}
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
