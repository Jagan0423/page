import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AccountSwitch from './components/AccountSwitch';
import MainForm from './components/MainForm';
import './App.css';

function App() {
  return (
  
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<AccountSwitch />} />
            <Route path="/form" element={<MainForm />} />
          </Routes>
        </div>
      </Router>
  
  );
}

export default App;