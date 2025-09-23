import React from 'react';
import { createRoot } from 'react-dom/client';
import DistPerfiles from './grafs/DistPerfiles';
import DistStatus from './grafs/DistStatus';
import RegistroVars from './grafs/RegistroVars';

const container = document.getElementById('root');
const root = createRoot(container);

root.render(
  <React.StrictMode>
    <DistPerfiles />
    <DistStatus />
    <RegistroVars />
  </React.StrictMode>
);

// done.