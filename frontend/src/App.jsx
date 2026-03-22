import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import RegisterPage from './pages/RegisterPage.jsx';
import PeoplePage from './pages/PeoplePage.jsx';

function App() {
  return (
    <Router>
      <nav>
        <NavLink to="/" end>Register</NavLink>
        <NavLink to="/people">People List</NavLink>
      </nav>
      <div className="container" style={{ marginTop: '30px' }}>
        <Routes>
          <Route path="/" element={<RegisterPage />} />
          <Route path="/people" element={<PeoplePage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
