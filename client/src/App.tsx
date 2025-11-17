import { Route, Routes } from 'react-router-dom';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
// Import a placeholder Todos page
const Todos = () => <h2>Your Todos</h2>;
// Import a placeholder Home page
const Home = () => <h2>Home Page</h2>;

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/todos" element={<Todos />} /> {/* Placeholder for Day 2 */}
    </Routes>
  );
}

export default App;