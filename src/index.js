import React from 'react';
import { createRoot } from 'react-dom/client';
import DistPerfiles from './components/Grafs/DistPerfiles';
import FiebreDesap from './components/Grafs/FiebreDesap';

const container = document.getElementById('root');
const root = createRoot(container);

root.render(
  <React.StrictMode>
    <DistPerfiles />
    <FiebreDesap />
  </React.StrictMode>
);

// done.
