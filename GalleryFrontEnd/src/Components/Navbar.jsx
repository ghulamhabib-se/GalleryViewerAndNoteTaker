// src/Components/Navbar.jsx
import { Link } from 'react-router';

export function Navbar() {
    return (
        <nav className="flex bg-amber-800 outline-2 text-2xl outline-black justify-between text-white font-bold gap-4 p-4">
            <Link to="/">File Displayer</Link>
            <div className="flex gap-4">
                <Link to="/">Home</Link>
                <Link to="/noteViewer">Note Viewer </Link>
                <Link to="/fileViewer">File Viewer</Link>
                <Link to="/about">About</Link>
            </div>
        </nav>
    );
}
