//importeert react hooks
import { useState, useEffect } from 'react';

//importeert useparams en link
import { useParams, Link } from 'react-router-dom';

//importeert de api functies
import { getProject, updateProject, deleteProject } from '../api/projects.js';

//importeert de authenticatiecontext
import { useAuth } from '../auth/authcontext.jsx';

//importeert het herbruikbare projectformulier
import ProjectForm from '../components/projectform.jsx';

//pagina met details van een project
export default function ProjectDetail() {

    //haalt het id uit de url
    const { id } = useParams();

    //controleert of de gebruiker mag wijzigen en verwijderen
    const { canEdit } = useAuth();

    //bewaart de gegevens van het project
    const [project, setProject] = useState(null);

    //houdt bij of gegevens worden geladen
    const [loading, setLoading] = useState(true);

    //bewaart de foutmelding
    const [error, setError] = useState('');

    //houdt bij of het wijzigformulier zichtbaar is
    const [editing, setEditing] = useState(false);

    //houdt bij of wijzigingen worden opgeslagen
    const [saving, setSaving] = useState(false);

    //houdt bij of het project wordt verwijderd
    const [deleting, setDeleting] = useState(false);

    //bewaart de succesmelding
    const [success, setSuccess] = useState('');

    //bewaart fouten tijdens schrijfacties
    const [actionError, setActionError] = useState('');

    //haalt het project op wanneer het id verandert
    useEffect(() => {

        //maakt het mogelijk om api verzoek te annuleren
        const controller = new AbortController();

        //zet de laadstatus aan
        setLoading(true);
        //reset de gegevens en meldingen van het vorige project
        setError('');
        setProject(null);
        setEditing(false);
        setSuccess('');
        setActionError('');

        //asynchrone functie om een specifiek project op te halen
        async function loadProject() {
            try {
                //haalt het project op via het id uit de url
                const data = await getProject(id, controller.signal);

                //controleert of het verzoek niet is geannuleerd
                if (!controller.signal.aborted) {
                     //slaat het opgehaalde project op in de state
                    setProject(data);
                }

            } catch (error) {

                //toont alleen een foutmelding als het verzoek niet is geannuleerd
                if (!controller.signal.aborted) {

                    //controleert of het project bestaat
                    if (error.status === 404) {
                        setError('Project niet gevonden.');
                    } else {
                        setError('Project ophalen is mislukt.');
                    }

                }

            } finally {

                //stopt de laadstatus wanneer het verzoek klaar is
                if (!controller.signal.aborted) {
                    setLoading(false);
                }

            }
        }

        //roept de functie aan om het project op te halen
        loadProject();

        //annuleert het vorige verzoek wanneer het id verandert of de pagina wordt verlaten
        return () => controller.abort();

        //voert het effect opnieuw uit wanneer het id verandert
    }, [id]);

    //wijzigt een bestaand project
    async function handleUpdate(data) {

         //geeft aan dat het opslaan bezig is
        setSaving(true);
        //wist eerdere fout- en succesmeldingen
        setActionError('');
        setSuccess('');

        try {

            //stuurt een put-verzoek naar de api
            await updateProject(id, data);

            //haalt de gewijzigde gegevens opnieuw op
            const updatedProject = await getProject(id);

            //werkt het project in de state bij
            setProject(updatedProject);
            //sluit het wijzigformulier
            setEditing(false);
            //toont een succesmelding
            setSuccess('Project succesvol gewijzigd.');

        } catch (error) {

            //controleert de statuscode en toont de bijbehorende foutmelding
            if (error.status === 401) {
                setActionError('Je moet eerst inloggen.');
            } else if (error.status === 403) {
                setActionError('Je hebt geen rechten om projecten te wijzigen.');
            } else if (error.status === 400) {
                setActionError('Controleer de ingevulde gegevens.');
            } else {
                setActionError('Project wijzigen is mislukt.');
            }

        } finally {
            //stopt de opslagstatus, ook als het wijzigen mislukt
            setSaving(false);
        }
    }

    //verwijdert een bestaand project
    async function handleDelete() {

        //vraagt eerst om bevestiging
        const confirmed = window.confirm(
            'Weet je zeker dat je dit project wilt verwijderen?'
        );

        //stopt wanneer de gebruiker annuleert
        if (!confirmed) {
            return;
        }

        //geeft aan dat het verwijderen bezig is
        setDeleting(true);
        //wist eerdere fout- en succesmeldingen
        setActionError('');
        setSuccess('');

        try {

            //stuurt een delete-verzoek naar de api
            await deleteProject(id);

            //verwijdert het project uit de state
            setProject(null);

            //toont een succesmelding
            setSuccess('Project succesvol verwijderd.');

        } catch (error) {

            //controleert de statuscode en toont de bijbehorende foutmelding
            if (error.status === 401) {
                setActionError('Je moet eerst inloggen.');
            } else if (error.status === 403) {
                setActionError('Je hebt geen rechten om projecten te verwijderen.');
            } else if (error.status === 404) {
                setActionError('Project niet gevonden.');
            } else {
                setActionError('Project verwijderen is mislukt.');
            }

        } finally {
            //stopt de verwijderstatus, ook als het verwijderen mislukt
            setDeleting(false);
        }
    }

    //toont de detailpagina
    return (
        <main className="project-year">

            <Link to="/projecten">Terug naar projecten</Link>

            {/*laadmelding*/}
            {loading && <p role="status">Project laden...</p>}

            {/*foutmelding*/}
            {error && <p role="alert">{error}</p>}

            {/*succesmelding*/}
            {success && (
                <p className="action-success" role="status">
                    {success}
                </p>
            )}

            {/*foutmelding bij schrijfacties*/}
            {actionError && (
                <p role="alert">{actionError}</p>
            )}

            {/*gegevens van het project*/}
            {!loading && !error && project && String(project.id) === id && (
                <article>

                    <h1>{project.titel}</h1>

                    <p>{project.beschrijving}</p>

                    <p>Categorie: {project.categorie}</p>

                    <p>GitHub: {project.gitHubUrl}</p>

                    <p>
                        Datum: {new Date(project.datum).toLocaleDateString('nl-NL')}
                    </p>

                    {/*beheerknoppen voor editor en admin*/}
                    {canEdit && !editing && (
                        <div className="project-actions">

                            <button
                                type="button"
                                disabled={deleting}
                                onClick={() => {
                                    setEditing(true);
                                    setSuccess('');
                                    setActionError('');
                                }}
                            >
                                Project wijzigen
                            </button>

                            <button
                                type="button"
                                className="delete-button"
                                onClick={handleDelete}
                                disabled={deleting}
                            >
                                {deleting
                                    ? 'Verwijderen...'
                                    : 'Project verwijderen'}
                            </button>

                        </div>
                    )}

                    {/*herbruikbaar wijzigformulier*/}
                    {canEdit && editing && (
                        <section>

                            <h2>Project wijzigen</h2>

                            <ProjectForm
                                key={project.id}
                                project={project}
                                onSubmit={handleUpdate}
                                onCancel={() => {
                                    setEditing(false);
                                    setActionError('');
                                }}
                                loading={saving}
                            />

                        </section>
                    )}

                </article>
            )}

        </main>
    );
}