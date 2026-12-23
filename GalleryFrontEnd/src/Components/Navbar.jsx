// src/Components/Navbar.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router'; // Use 'react-router-dom' for web apps

export function Navbar() {
    const [serverState, setServerState] = useState(true);
    useEffect(() => {
        const checkServer = async () => {
            try {
                // Replace with your Express server URL
                const response = await fetch('http://localhost:3000');
                setServerState(response.ok);
            } catch (error) {
                console.log(error);
                setServerState(false);
            }
        };

        checkServer(); 
        const interval = setInterval(checkServer, 2000); 

        return () => clearInterval(interval); 
    }, []);

    return (
        <nav className="flex bg-amber-800 outline-2 text-2xl outline-black justify-between items-center text-white font-bold gap-4 p-4">
            <Link to="/">File Displayer</Link>

            <div className="flex items-center gap-4">
                <Link to="/">Home</Link>
                <Link to="/noteViewer">Note Viewer</Link>
                <Link to="/fileViewer">File Viewer</Link>
                <Link to="/about">About</Link>

                {/* Status Indicator Dot */}
                <span
                    className={`w-3 h-3 p-2 border-2 border-black  rounded-full inline-block animate-pulse [animation-duration:1s] ${serverState
                        ? 'bg-green-900 shadow-[0_0_8px_#22c55e]'
                        : 'bg-red-900 shadow-[0_0_8px_#ef4444]'
                        }`}
                ></span>

            </div>
        </nav>
    );
}
