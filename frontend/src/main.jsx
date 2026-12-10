//helpt mogelijke problemen in react te ontdekken
import { StrictMode } from 'react';

//maakt het mogelijk om react in html te tonen
import { createRoot } from 'react-dom/client';

//importeert react router
import { BrowserRouter } from 'react-router-dom';

//importeert de authenticatieprovider
import { AuthProvider } from './auth/authcontext.jsx';

//importeert de algemene css
import './index.css';

//importeert de hoofdcomponent
import App from './App.jsx';

//zoekt het root-element in index.html en start react
createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <AuthProvider>
                <App />
            </AuthProvider>
        </BrowserRouter>
    </StrictMode>,
);