import './App.css';
import Login from './pages/login'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Signup from './pages/signup';
import AddItem from './pages/addItem';
import HomePage from './pages/homepage';

function App() {
  return (
    <BrowserRouter>

      <Routes>
        <Route exact path="/" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/addItem" element={<AddItem />} />

        <Route path="/homepage" element={<HomePage />} />

      </Routes>

    </BrowserRouter>

  );
}

export default App;
