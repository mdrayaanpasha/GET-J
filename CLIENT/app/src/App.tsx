import {BrowserRouter as Router, Route, Routes} from 'react-router-dom';


export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<div className="text-3xl font-bold underline">Hello, JHelper!</div>} />
      </Routes>
    </Router>
  );
}