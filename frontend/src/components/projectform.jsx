//importeert react state
import { useState } from 'react';

//herbruikbaar formulier voor toevoegen en wijzigen
export default function ProjectForm({
    project,
    onSubmit,
    onCancel,
    loading
}) {

    //houdt de invoervelden bij
    const [titel, setTitel] = useState(project?.titel ?? '');
    const [beschrijving, setBeschrijving] = useState(project?.beschrijving ?? '');
    const [categorie, setCategorie] = useState(project?.categorie ?? '');
    const [gitHubUrl, setGitHubUrl] = useState(project?.gitHubUrl ?? '');
    const [datum, setDatum] = useState(project?.datum?.slice(0, 10) ?? '');

    //verwerkt het formulier
    function handleSubmit(event) {
        event.preventDefault();

        //stuurt de ingevulde gegevens naar de bovenliggende component
        onSubmit({
            titel: titel.trim(),
            beschrijving: beschrijving.trim(),
            categorie: categorie.trim(),
            gitHubUrl: gitHubUrl.trim(),
            datum
        });
    }

    return (
        <form className="project-form" onSubmit={handleSubmit}>

            <label htmlFor="titel">Titel</label>
            <input
                id="titel"
                type="text"
                value={titel}
                onChange={event => setTitel(event.target.value)}
                required
            />

            <label htmlFor="beschrijving">Beschrijving</label>
            <textarea
                id="beschrijving"
                value={beschrijving}
                onChange={event => setBeschrijving(event.target.value)}
                required
            />

            <label htmlFor="categorie">Categorie</label>
            <input
                id="categorie"
                type="text"
                value={categorie}
                onChange={event => setCategorie(event.target.value)}
                required
            />

            <label htmlFor="github">GitHub-link</label>
            <input
                id="github"
                type="url"
                value={gitHubUrl}
                onChange={event => setGitHubUrl(event.target.value)}
            />

            <label htmlFor="datum">Datum</label>
            <input
                id="datum"
                type="date"
                value={datum}
                onChange={event => setDatum(event.target.value)}
                required
            />

            <button type="submit" disabled={loading}>
                {loading ? 'Opslaan...' : 'Opslaan'}
            </button>

            <button
                type="button"
                onClick={onCancel}
                disabled={loading}
            >
                Annuleren
            </button>

        </form>
    );
}