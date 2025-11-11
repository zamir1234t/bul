import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import App from './App.tsx';
import Men from './paradigma/paradigm.tsx';
import Massively from './massi/massively.tsx';
import Test from './massi/test.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/men" element={<Men />} />
        <Route path="/massively" element={<Massively />}>
          <Route path="test" element={<Test />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
