import { Link } from 'react-router';

function Footer() {
    return (
        <footer className="bg-black text-white  border-t border-zinc-800">
            <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-6">

                {/* Feature Links / Labels */}
                <div className="flex flex-wrap justify-center md:justify-start gap-6 text-sm font-semibold text-zinc-300">
                    <h1 className="hover:text-yellow-500 cursor-pointer transition">View Files</h1>
                    <h1 className="hover:text-yellow-500 cursor-pointer transition">Add File</h1>
                    <h1 className="hover:text-yellow-500 cursor-pointer transition">Delete Files</h1>
                    <h1 className="hover:text-yellow-500 cursor-pointer transition">Remain Files</h1>
                    <h1 className="hover:text-yellow-500 cursor-pointer transition">Remote Server Monitoring</h1>
                </div>

                {/* External / Social Links */}
                <div className="flex gap-4 text-sm font-bold">
                    <Link
                        to="https://github.com"
                        target="_blank"
                        className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-yellow-700 text-white transition"
                    >
                        GitHub
                    </Link>
                    <Link
                        to="https://linkedin.com"
                        target="_blank"
                        className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-yellow-700 text-white transition"
                    >
                        LinkedIn
                    </Link>
                </div>

            </div>
        </footer>
    );
}

export default Footer;
