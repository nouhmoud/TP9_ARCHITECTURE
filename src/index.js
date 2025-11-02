import React from 'react';
import ReactDOM from 'react-dom/client';
// IMPORTER BOOTSTRAP ICI : Assurez-vous que cette ligne est présente
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);

reportWebVitals();