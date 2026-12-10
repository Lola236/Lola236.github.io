//importeert usestate van react
import { useState } from 'react';

//pagina met contactformulier
export default function Contact() {

    //bewaart de ingevulde gegevens
    const [naam, setNaam] = useState('');
    const [email, setEmail] = useState('');
    const [bericht, setBericht] = useState('');

    //bewaart de foutmeldingen
    const [naamFout, setNaamFout] = useState('');
    const [emailFout, setEmailFout] = useState('');
    const [berichtFout, setBerichtFout] = useState('');

    //bewaart de succesmelding
    const [succesmelding, setSuccesmelding] = useState('');

    //wordt uitgevoerd als gebruiker op versturen klikt
    function handleSubmit(event) {

        //voorkomt dat de pagina opnieuw wordt geladen
        event.preventDefault();

        //houdt bij of het formulier geldig is
        let geldig = true;

        //naam controleren
        if (naam.trim() === '') {
            setNaamFout('Vul je naam in.');
            geldig = false;
        } else {
            setNaamFout('');
        }

        //email controleren
        if (email.trim() === '') {
            setEmailFout('Vul je e-mailadres in.');
            geldig = false;
        } else if (!event.currentTarget.elements.email.validity.valid) {
            setEmailFout('Vul een geldig e-mailadres in.');
            geldig = false;
        } else {
            setEmailFout('');
        }

        //bericht controleren
        if (bericht.trim() === '') {
            setBerichtFout('Vul een bericht in.');
            geldig = false;
        } else if (bericht.trim().length < 10) {
            setBerichtFout('Je bericht moet minimaal 10 tekens bevatten.');
            geldig = false;
        } else {
            setBerichtFout('');
        }

        //controleert of alle velden goed zijn ingevuld
        if (geldig) {
            setSuccesmelding(
                'Bedankt voor je bericht! Het formulier is succesvol ingevuld.'
            );
        } else {
            setSuccesmelding('');
        }
    }

    //toont de contactpagina
    return (
        <main>

            {/*contactformulier*/}
            <section className="contact-section">

                <h1>Contact</h1>

                <p>
                    Wil je contact met mij opnemen? Vul dan het formulier hieronder in.
                </p>

                {/*formulier*/}
                <form id="contact-form" onSubmit={handleSubmit} noValidate>

                    <fieldset>

                        <legend>Contactformulier</legend>

                        {/*naam*/}
                        <div className="form-group">

                            <label htmlFor="naam">Naam (verplicht)</label>

                            <input
                                type="text"
                                id="naam"
                                name="naam"
                                autoComplete="name"
                                value={naam}
                                onChange={(event) => setNaam(event.target.value)}
                                aria-describedby="naam-fout"
                                aria-invalid={naamFout !== ''}
                                required
                            />

                            <p id="naam-fout" className="foutmelding">
                                {naamFout}
                            </p>

                        </div>

                        {/*email*/}
                        <div className="form-group">

                            <label htmlFor="email">E-mailadres (verplicht)</label>

                            <input
                                type="email"
                                id="email"
                                name="email"
                                autoComplete="email"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                aria-describedby="email-fout"
                                aria-invalid={emailFout !== ''}
                                required
                            />

                            <p id="email-fout" className="foutmelding">
                                {emailFout}
                            </p>

                        </div>

                        {/*bericht*/}
                        <div className="form-group">

                            <label htmlFor="bericht">Bericht (verplicht)</label>

                            <textarea
                                id="bericht"
                                name="bericht"
                                minLength={10}
                                value={bericht}
                                onChange={(event) => setBericht(event.target.value)}
                                aria-describedby="bericht-fout"
                                aria-invalid={berichtFout !== ''}
                                required
                            />

                            <p id="bericht-fout" className="foutmelding">
                                {berichtFout}
                            </p>

                        </div>

                    </fieldset>

                    {/*formulier versturen*/}
                    <button type="submit">Versturen</button>

                </form>

                {/*succesmelding*/}
                <p id="succesmelding" aria-live="polite">
                    {succesmelding}
                </p>

            </section>

        </main>
    );
}