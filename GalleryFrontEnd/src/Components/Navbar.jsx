// src/Navbar.jsx
import { Routes, Route, Link } from 'react-router';
import Home from "./Home";
import About from "./About";
import FileViewer from "./FileViewer";

export function Navbar() {
    return (
        <>
            <nav className="flex bg-amber-800 outline-2 text-2xl outline-black justify-between text-white font-bold gap-4 p-4">
                <h1>File Displayer</h1>
                <div className="flex gap-4">
                    <Link to="/">Home</Link>
                    <Link to="/fileViewer">File Viewer</Link>
                    <Link to="/about">About</Link>
                </div>
            </nav>

            {/* Keep Routes outside <nav> so pages render below the navbar */}
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/fileViewer" element={<FileViewer />} />
                <Route path="/about" element={<About />} />
                {/* Catch-all route for undefined URLs */}
                <Route path="*" element={<h1>404 - Page Not Found</h1>} />
            </Routes>
        </>
    );
}
