//importeert react hooks
import { useState, useEffect } from 'react';

//importeert useparams en link
import { useParams, Link } from 'react-router-dom';

//importeert de api-functies
import { getBlogpost, updateBlogpost, deleteBlogpost } from '../api/blogposts.js';

//importeert de authenticatiecontext
import { useAuth } from '../auth/authcontext.jsx';

//importeert het blogformulier
import BlogForm from '../components/blogform.jsx';

//pagina met details van een blogpost
export default function BlogDetail() {

    //haalt het id uit de url
    const { id } = useParams();

    //controleert of de gebruiker mag schrijven
    const { canEdit } = useAuth();

    //bewaart de gegevens van de blogpost
    const [blogpost, setBlogpost] = useState(null);

    //houdt bij of gegevens worden geladen
    const [loading, setLoading] = useState(true);

    //bewaart de foutmelding
    const [error, setError] = useState('');

    //houdt bij of het wijzigformulier zichtbaar is
    const [editing, setEditing] = useState(false);

    //houdt bij of de wijziging wordt opgeslagen
    const [saving, setSaving] = useState(false);

    //houdt bij of de blogpost wordt verwijderd
    const [deleting, setDeleting] = useState(false);

    //bewaart de succesmelding
    const [success, setSuccess] = useState('');

    //bewaart fouten bij beheeracties
    const [actionError, setActionError] = useState('');

    //haalt de blogpost op wanneer het id verandert
    useEffect(() => {

        const controller = new AbortController();

        setLoading(true);
        setError('');
        setBlogpost(null);
        setEditing(false);
        setSuccess('');
        setActionError('');

        async function loadBlogpost() {
            try {
                const data = await getBlogpost(id, controller.signal);

                if (!controller.signal.aborted) {
                    setBlogpost(data);
                }

            } catch (error) {

                if (!controller.signal.aborted) {

                    if (error.status === 404) {
                        setError('Blogpost niet gevonden.');
                    } else {
                        setError('Blogpost ophalen is mislukt.');
                    }

                }

            } finally {

                if (!controller.signal.aborted) {
                    setLoading(false);
                }

            }

        }

        loadBlogpost();

        //annuleert het vorige verzoek
        return () => controller.abort();

    }, [id]);

    //wijzigt een bestaande blogpost
    async function handleUpdate(updatedBlogpost) {

        setSaving(true);
        setSuccess('');
        setActionError('');

        try {

            //slaat de wijziging op via de api
            await updateBlogpost(id, updatedBlogpost);

            setEditing(false);
            setSuccess('Blogpost succesvol gewijzigd.');

            //haalt de bijgewerkte blogpost op
            try {
                const data = await getBlogpost(id);
                setBlogpost(data);
            } catch {
                setError('Blogpost is gewijzigd, maar kon niet opnieuw worden opgehaald. Ververs de pagina.');
            }

        } catch (error) {

            if (error.status === 401) {
                setActionError('Je moet ingelogd zijn om een blogpost te wijzigen.');
            } else if (error.status === 403) {
                setActionError('Je hebt geen toestemming om blogposts te wijzigen.');
            } else if (error.status === 400) {
                setActionError('Controleer de ingevulde bloggegevens.');
            } else if (error.status === 404) {
                setActionError('Blogpost niet gevonden.');
            } else {
                setActionError('Blogpost wijzigen is mislukt.');
            }

        } finally {
            setSaving(false);
        }
    }

    //verwijdert een bestaande blogpost
    async function handleDelete() {

        //vraagt eerst om bevestiging
        const confirmed = window.confirm(
            'Weet je zeker dat je deze blogpost wilt verwijderen?'
        );

        //stopt wanneer de gebruiker annuleert
        if (!confirmed) {
            return;
        }

        setDeleting(true);
        setSuccess('');
        setActionError('');

        try {

            //verwijdert de blogpost via de api
            await deleteBlogpost(id);

            //verwijdert de blogpost uit de state
            setBlogpost(null);

            setSuccess('Blogpost succesvol verwijderd.');

        } catch (error) {

            if (error.status === 401) {
                setActionError('Je moet ingelogd zijn om een blogpost te verwijderen.');
            } else if (error.status === 403) {
                setActionError('Je hebt geen toestemming om blogposts te verwijderen.');
            } else if (error.status === 404) {
                setActionError('Blogpost niet gevonden.');
            } else {
                setActionError('Blogpost verwijderen is mislukt.');
            }

        } finally {
            setDeleting(false);
        }
    }

    //toont de detailpagina
    return (
        <main className="blog-section">

            <Link to="/blog">Terug naar blogs</Link>

            {/*succesmelding*/}
            {success && (
                <p className="action-success" role="status">
                    {success}
                </p>
            )}

            {/*foutmelding bij beheeracties*/}
            {actionError && (
                <p role="alert">{actionError}</p>
            )}

            {/*laadmelding*/}
            {loading && <p role="status">Blogpost laden...</p>}

            {/*foutmelding*/}
            {error && <p role="alert">{error}</p>}

            {/*gegevens van de blogpost*/}
            {!loading && !error && blogpost && String(blogpost.id) === id && (
                <article className="blog-card">

                    <h1>{blogpost.titel}</h1>

                    <p>
                        Gepubliceerd op: {
                            new Date(blogpost.publicatiedatum)
                                .toLocaleDateString('nl-NL')
                        }
                    </p>

                    <p>{blogpost.inhoud}</p>

                    {/*beheerknoppen voor editor en admin*/}
                    {canEdit && !editing && (
                        <div className="action-buttons">

                            <button
                                type="button"
                                onClick={() => {
                                    setEditing(true);
                                    setSuccess('');
                                    setActionError('');
                                }}
                                disabled={saving || deleting}
                            >
                                Blogpost wijzigen
                            </button>

                            <button
                                className="delete-button"
                                type="button"
                                onClick={handleDelete}
                                disabled={saving || deleting}
                            >
                                {deleting
                                    ? 'Verwijderen...'
                                    : 'Blogpost verwijderen'}
                            </button>

                        </div>
                    )}

                    {/*formulier voor het wijzigen*/}
                    {canEdit && editing && (
                        <div>
                            <h2>Blogpost wijzigen</h2>

                            <BlogForm
                                blogpost={blogpost}
                                onSubmit={handleUpdate}
                                onCancel={() => {
                                    setEditing(false);
                                    setActionError('');
                                }}
                                loading={saving}
                            />
                        </div>
                    )}

                </article>
            )}

        </main>
    );
}