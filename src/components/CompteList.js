import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';

function CompteList() {
    // Déclaration d'un état pour stocker les comptes
    const [comptes, setComptes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Utilisation de useEffect pour effectuer un appel à l'API dès le chargement
    useEffect(() => {
        // Note importante : La syntaxe avec backtick (`) est nécessaire pour interpréter la variable.
        axios.get(`http://localhost:8082/banque/comptes`)
            .then(response => {
                setComptes(response.data); // Mise à jour de l'état avec les données récupérées
                setLoading(false);
            })
            .catch(err => {
                console.error("Erreur lors de la récupération des comptes:", err);
                setError("Échec de la récupération des données. Assurez-vous que l'API est démarrée sur " + API_BASE_URL); // Gestion des erreurs
                setLoading(false);
            });
    }, []); // Le tableau vide indique que l'effet s'exécute uniquement au montage du composant

    if (loading) {
        return (
            <div className="text-center mt-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Chargement...</span>
                </div>
                <p className="mt-2">Chargement des données...</p>
            </div>
        );
    }

    if (error) {
        return <div className="alert alert-danger mt-4" role="alert">{error}</div>;
    }

    // Affichage du tableau des comptes
    return (
        <div className="container mt-4">
            <h2 className="mb-4">Liste des Comptes</h2>
            <table className="table table-striped table-hover table-bordered">
                <thead className="table-dark">
                <tr>
                    <th>ID</th>
                    <th>Solde</th>
                    <th>Date de Création</th>
                    <th>Type</th>
                </tr>
                </thead>
                <tbody>
                {comptes.length > 0 ? (
                    comptes.map(compte => (
                        <tr key={compte.id}>
                            <td>{compte.id}</td>
                            {/* Formatage du solde en devise (simple pour l'exemple) */}
                            <td>{compte.solde ? `${compte.solde} €` : 'N/A'}</td>
                            <td>{compte.dateCreation}</td>
                            <td>{compte.type}</td>
                        </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan="4" className="text-center">Aucun compte trouvé.</td>
                    </tr>
                )}
                </tbody>
            </table>
        </div>
    );
}

export default CompteList;