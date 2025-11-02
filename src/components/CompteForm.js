import React, { useState } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config'; // Importation de l'URL de base de l'API

function CompteForm() {
    // 1. Initialisation de l'état pour stocker les données du formulaire
    const [compte, setCompte] = useState({ solde: '', dateCreation: '', type: 'COURANT' });
    const [message, setMessage] = useState(''); // Pour afficher le message de succès ou d'erreur
    const [isSubmitting, setIsSubmitting] = useState(false); // Pour gérer l'état de soumission

    // 2. Gestion des changements dans les champs du formulaire
    const handleChange = (e) => {
        setMessage(''); // Efface tout message précédent lors de la modification
        setCompte({ ...compte, [e.target.name]: e.target.value });
    };

    // 3. Gestion de la soumission du formulaire
    const handleSubmit = (e) => {
        e.preventDefault(); // Empêche le rechargement de la page

        setIsSubmitting(true);
        setMessage('');

        // Envoie une requête POST avec les données
        axios.post(`http://localhost:8082/banque/comptes`, compte)
            .then(response => {
                // Confirmation de l'ajout (affichage d'un message UI au lieu de alert())
                setMessage(`Succès : Compte ajouté avec l'ID ${response.data.id || 'N/A'} !`);
                setCompte({ solde: '', dateCreation: '', type: 'COURANT' }); // Réinitialise le formulaire
            })
            .catch(error => {
                console.error("Erreur lors de l'ajout du compte:", error);
                setMessage("Erreur : Échec de l'ajout du compte. Vérifiez que l'API est fonctionnelle.");
            })
            .finally(() => {
                setIsSubmitting(false);
            });
    };

    return (
        <div className="container mt-4 p-4 border rounded shadow-sm bg-light">
            <h2 className="text-primary mb-4">Ajouter un Nouveau Compte</h2>

            {/* Affichage des messages de succès ou d'erreur */}
            {message && (
                <div className={`alert ${message.startsWith('Succès') ? 'alert-success' : 'alert-danger'} fade show`} role="alert">
                    {message}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="solde" className="form-label">Solde Initial (€)</label>
                    <input
                        type="number"
                        id="solde"
                        name="solde"
                        className="form-control"
                        value={compte.solde}
                        onChange={handleChange}
                        required
                        min="0"
                        placeholder="Ex: 500.00"
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="dateCreation" className="form-label">Date de Création</label>
                    <input
                        type="date"
                        id="dateCreation"
                        name="dateCreation"
                        className="form-control"
                        value={compte.dateCreation}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="type" className="form-label">Type de Compte</label>
                    <select
                        id="type"
                        name="type"
                        className="form-select"
                        value={compte.type}
                        onChange={handleChange}
                        required
                    >
                        <option value="COURANT">Compte Courant</option>
                        <option value="EPARGNE">Compte Épargne</option>
                    </select>
                </div>

                <button
                    type="submit"
                    className="btn btn-primary w-100"
                    disabled={isSubmitting} // Désactive le bouton lors de la soumission
                >
                    {isSubmitting ? (
                        <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                            Ajout en cours...
                        </>
                    ) : (
                        'Ajouter le Compte'
                    )}
                </button>
            </form>
        </div>
    );
}

export default CompteForm;