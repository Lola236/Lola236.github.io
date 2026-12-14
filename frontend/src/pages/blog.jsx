//importeert react hooks
import { useState, useEffect } from 'react';

//importeert link van react router
import { Link } from 'react-router-dom';

//importeert de api functies
import { getBlogposts, createBlogpost } from '../api/blogposts.js';

//importeert de authenticatiecontext
import { useAuth } from '../auth/authcontext.jsx';

//importeert het blogformulier
import BlogForm from '../components/blogform.jsx';

//page met overzicht van mijn blogs
export default function Blog() {

    //controleert of gebruiker mag schrijven
    const { canEdit } = useAuth();

    //bewaart blogposts
    const [blogposts, setBlogposts] = useState([]);

    //houdt bij of gegevens worden geladen
    const [loading, setLoading] = useState(true);

    //bewaart foutmelding
    const [error, setError] = useState('');

    //houdt bij of het formulier zichtbaar is
    const [showForm, setShowForm] = useState(false);

    //houdt bij of een blogpost wordt opgeslagen
    const [saving, setSaving] = useState(false);

    //bewaart succesmelding
    const [success, setSuccess] = useState('');

    //bewaart fouten bij beheeracties
    const [actionError, setActionError] = useState('');

    //haalt blogposts op wanneer page wordt geopend
    useEffect(() => {

        //maakt het mogelijk om het api verzoek te annuleren
        const controller = new AbortController();

        //asynchrone functie om blogposts op te halen
        async function loadBlogposts() {
            try {
                //haalt alle blogposts op via de api
                const data = await getBlogposts(controller.signal);

                //controleert of het verzoek niet is geannuleerd
                if (!controller.signal.aborted) {
                    //slaat de opgehaalde blogposts op in de state
                    setBlogposts(data);
                }

            } catch {
                if (!controller.signal.aborted) {
                    setError('Blogposts ophalen is mislukt.');
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        loadBlogposts();

        //annuleert het verzoek wanneer de pagina wordt verlaten
        return () => controller.abort();

    }, []);

    //voegt een nieuwe blogpost toe
    async function handleCreate(blogpost) {

        setActionError('');
        setSuccess('');
        setSaving(true);

        try {

            //slaat de blogpost op via de api
            await createBlogpost(blogpost);

            setShowForm(false);
            setSuccess('Blogpost succesvol toegevoegd.');

            //haalt de bijgewerkte blogposts op
            try {
                const data = await getBlogposts();
                setBlogposts(data);
                setError('');
            } catch {
                setError('Blogpost is opgeslagen, maar het overzicht kon niet worden bijgewerkt. Ververs de pagina.');
            }

        } catch (error) {

            if (error.status === 401) {
                setActionError('Je moet ingelogd zijn om een blogpost toe te voegen.');
            } else if (error.status === 403) {
                setActionError('Je hebt geen toestemming om blogposts toe te voegen.');
            } else if (error.status === 400) {
                setActionError('Controleer de ingevulde bloggegevens.');
            } else {
                setActionError('Blogpost toevoegen is mislukt.');
            }

        } finally {
            setSaving(false);
        }
    }

    //toont de blogpagina
    return (
        <>
            {/*introductie*/}
            <header className="blog-header">

                <div className="blog-header-text">

                    <p className="blog-label">MIJN BLOG</p>

                    <h1>Blog</h1>

                    <p className="blog-description">
                        Hier deel ik wat ik leer tijdens mijn studie en mijn ontwikkeling binnen deze studie.
                    </p>

                </div>

            </header>

            <main>

                <section className="blog-section">

                    <h2>Mijn blogs</h2>

                    {/*toevoegknop voor editor en admin*/}
                    {canEdit && !showForm && (
                        <button
                            type="button"
                            onClick={() => {
                                setShowForm(true);
                                setSuccess('');
                                setActionError('');
                            }}
                            disabled={loading || saving}
                        >
                            Blogpost toevoegen
                        </button>
                    )}

                    {/*blogformulier*/}
                    {canEdit && showForm && (
                        <div>
                            <h3>Nieuwe blogpost toevoegen</h3>

                            <BlogForm
                                onSubmit={handleCreate}
                                onCancel={() => {
                                    setShowForm(false);
                                    setActionError('');
                                }}
                                loading={saving}
                            />
                        </div>
                    )}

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
                    {loading && <p role="status">Blogposts laden...</p>}

                    {/*foutmelding*/}
                    {error && <p role="alert">{error}</p>}

                    {/*lege lijst*/}
                    {!loading && !error && blogposts.length === 0 && (
                        <p>Er zijn nog geen blogposts.</p>
                    )}

                    {/*overzicht van blogs*/}
                    <div className="blog-grid">

                        {blogposts.map(blogpost => (
                            <article className="blog-card" key={blogpost.id}>

                                <h3>{blogpost.titel}</h3>

                                <p>{blogpost.inhoud}</p>

                                <Link to={`/blog/${blogpost.id}`}>
                                    Lees meer
                                </Link>

                            </article>
                        ))}

                    </div>

                </section>

            </main>
        </>
    );
}