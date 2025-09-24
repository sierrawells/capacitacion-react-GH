import React from 'react';
import { createRoot } from 'react-dom/client';
import DistPerfiles from './grafs/DistPerfiles';

const container = document.getElementById('root');
const root = createRoot(container);

root.render(
  <React.StrictMode>
    <DistPerfiles />
  </React.StrictMode>
);

// done.
