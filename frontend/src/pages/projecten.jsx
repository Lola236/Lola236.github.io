//importeert react hooks
import { useState, useEffect } from 'react';

//importeert link van react router
import { Link } from 'react-router-dom';

//importeert de api-functies
import { getProjects, createProject } from '../api/projects.js';

//importeert de authenticatiecontext
import { useAuth } from '../auth/authcontext.jsx';

//importeert het projectformulier
import ProjectForm from '../components/projectform.jsx';

//pagina met overzicht van mijn projecten
export default function Projects() {

    //controleert of de gebruiker mag schrijven
    const { canEdit } = useAuth();

    //bewaart de projecten
    const [projects, setProjects] = useState([]);

    //houdt bij of gegevens worden geladen
    const [loading, setLoading] = useState(true);

    //bewaart de foutmelding
    const [error, setError] = useState('');

    //houdt bij of het formulier zichtbaar is
    const [showForm, setShowForm] = useState(false);

    //houdt bij of een project wordt opgeslagen
    const [saving, setSaving] = useState(false);

    //bewaart de succesmelding
    const [success, setSuccess] = useState('');

    //bewaart fouten bij beheeracties
    const [actionError, setActionError] = useState('');

    //haalt projecten op wanneer de pagina wordt geopend
    useEffect(() => {

        const controller = new AbortController();

        async function loadProjects() {
            try {
                const data = await getProjects(controller.signal);

                if (!controller.signal.aborted) {
                    setProjects(data);
                }
            } catch {
                if (!controller.signal.aborted) {
                    setError('Projecten ophalen is mislukt.');
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        loadProjects();

        //annuleert het verzoek wanneer de pagina wordt verlaten
        return () => controller.abort();

    }, []);

    //voegt een nieuw project toe
    async function handleCreate(project) {

        setActionError('');
        setSuccess('');
        setSaving(true);

        try {
            //slaat het project op via de api
            await createProject(project);

            setShowForm(false);
            setSuccess('Project succesvol toegevoegd.');

            //haalt de bijgewerkte projecten op
            try {
                const data = await getProjects();
                setProjects(data);
                setError('');
            } catch {
                setError('Project is opgeslagen, maar het overzicht kon niet worden bijgewerkt. Ververs de pagina.');
            }

        } catch (error) {

            if (error.status === 401) {
                setActionError('Je moet ingelogd zijn om een project toe te voegen.');
            } else if (error.status === 403) {
                setActionError('Je hebt geen toestemming om projecten toe te voegen.');
            } else if (error.status === 400) {
                setActionError('Controleer de ingevulde projectgegevens.');
            } else {
                setActionError('Project toevoegen is mislukt.');
            }

        } finally {
            setSaving(false);
        }
    }

    //toont de projectenpagina
    return (
        <>
            {/*introductie*/}
            <header className="project-header">

                <div className="project-header-text">

                    <p className="project-label">MIJN WERK</p>

                    <h1>Projecten</h1>

                    <p className="project-description">
                        Een overzicht van projecten waar ik aan heb gewerkt,
                        van softwareontwikkeling en webdevelopment tot data en AI.
                    </p>

                </div>

            </header>

            <main>

                <section className="project-year">

                    <h2>Mijn projecten</h2>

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
                            Project toevoegen
                        </button>
                    )}

                    {/*projectformulier*/}
                    {canEdit && showForm && (
                        <div>
                            <h3>Nieuw project toevoegen</h3>

                            <ProjectForm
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
                    {success && <p role="status">{success}</p>}

                    {/*foutmelding bij beheeracties*/}
                    {actionError && <p role="alert">{actionError}</p>}

                    {/*laadmelding*/}
                    {loading && <p role="status">Projecten laden...</p>}

                    {/*foutmelding*/}
                    {error && <p role="alert">{error}</p>}

                    {/*lege lijst*/}
                    {!loading && !error && projects.length === 0 && (
                        <p>Er zijn nog geen projecten.</p>
                    )}

                    {/*overzicht van projecten*/}
                    <div className="project-grid">

                        {projects.map(project => (
                            <article className="project-card" key={project.id}>

                                <h3>{project.titel}</h3>

                                <p>{project.beschrijving}</p>

                                <Link to={`/projecten/${project.id}`}>
                                    Bekijk project
                                </Link>

                            </article>
                        ))}

                    </div>

                </section>

            </main>
        </>
    );
}