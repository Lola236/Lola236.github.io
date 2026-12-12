//importeert react router
import { Routes, Route } from 'react-router-dom';

//importeert de componenten
import WhoAmI from './pages/whoami.jsx';
import Projects from './pages/projecten.jsx';
import ProjectDetail from './pages/projectdetail.jsx';
import Blog from './pages/blog.jsx';
import BlogDetail from './pages/blogdetail.jsx';
import Contact from './pages/contact.jsx';
import NotFound from './pages/notfound.jsx';
import Register from './pages/register.jsx';
import Login from './pages/login.jsx';
import Navbar from './components/navbar.jsx';
import Footer from './components/footer.jsx';

//hoofdcomponent van mijn portfolio
export default function App() {
    //toont de componenten en routes
    return (
        <>
            <Navbar />
            <Routes>
                <Route path="/" element={<WhoAmI />} />
                <Route path="/projecten" element={<Projects />} />
                <Route path="/projecten/:id" element={<ProjectDetail />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:id" element={<BlogDetail />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
            <Footer />
        </>
    );
}