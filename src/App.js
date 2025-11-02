import React from 'react';
import CompteList from './components/CompteList';
import CompteForm from './components/CompteForm';
import 'bootstrap/dist/css/bootstrap.min.css';
import logo from './logo.svg';

function App() {
    return (
        <div className="container mt-5">
            {/* En-tête simple pour la clarté */}
            <header className="text-center mb-4">
                <h1 className="text-primary">Gestion des Comptes</h1>
                <p className="lead">Intégration du formulaire et de la liste des comptes.</p>
            </header>

            {/* Intégration simple des composants selon l'Étape 5 */}
            <div className="row justify-content-center">
                <div className="col-12">
                    <CompteForm />
                    <CompteList />
                </div>
            </div>
        </div>
    );
}

export default App;