import './App.css';
import AllPosts from './components/AllPosts';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Create from './components/Create';
import Navbar from './components/Navbar';
import Edit from './components/Edit';
import ViewJob from './components/ViewJob';
import Login from './components/Login';
import Register from './components/Register';
import ProtectedRoute from './components/ProtectRoute';

function App() {
  return (
    <>
      <Navbar/>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path='/' element={<AllPosts/>}/>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected */}
          <Route path="/create" element={
            <ProtectedRoute>
              <Create />
            </ProtectedRoute>
          } />
          <Route path="/edit" element={
            <ProtectedRoute>
              <Edit />
            </ProtectedRoute>
          } />
          <Route path="/view/:id" element={
            <ProtectedRoute>
              <ViewJob />
            </ProtectedRoute>
          } />
        </Routes>
      </BrowserRouter> 
    </>
  );
}

export default App;
