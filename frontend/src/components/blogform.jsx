//importeert react state
import { useState } from 'react';

//herbruikbaar formulier voor toevoegen en wijzigen
export default function BlogForm({
    blogpost,
    onSubmit,
    onCancel,
    loading
}) {

    //houdt de invoervelden bij
    const [titel, setTitel] = useState(blogpost?.titel ?? '');
    const [inhoud, setInhoud] = useState(blogpost?.inhoud ?? '');

    //verwerkt het formulier
    function handleSubmit(event) {
        event.preventDefault();

        //stuurt de ingevulde gegevens naar de bovenliggende component
        onSubmit({
            titel: titel.trim(),
            inhoud: inhoud.trim()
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

            <label htmlFor="inhoud">Inhoud</label>
            <textarea
                id="inhoud"
                value={inhoud}
                onChange={event => setInhoud(event.target.value)}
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