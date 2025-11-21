import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import EntryGate from './pages/EntryGate';
import Home from './pages/Home';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<EntryGate />} />
        <Route path="/home" element={<Home />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
