import { useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Admin from './pages/Admin.jsx';
import Deals from './pages/Deals.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import RunXray from './pages/RunXray.jsx';
import SubmitReport from './pages/SubmitReport.jsx';
import { seedStorage } from './utils/storage.js';

export default function App() {
  useEffect(() => {
    seedStorage();
  }, []);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/run-xray" element={<RunXray />} />
        <Route path="/deals" element={<Deals />} />
        <Route path="/submit-report" element={<SubmitReport />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
