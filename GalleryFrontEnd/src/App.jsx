import { Routes, Route } from "react-router";
import About from "./Components/About";
import Footer from "./Components/Footer";
import Header from "./Components/header";
import Home from "./Components/Home";
import FileViewer from "./Components/FileViewer";
import { Navbar } from "./Components/Navbar";
import NoteViewer from "./Components/NoteView";

function App() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-zinc-950 text-white">
      <div>
        <Navbar />
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/noteViewer" element={<NoteViewer />} />
          <Route path="/fileViewer" element={<FileViewer />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<h1 className="text-center mt-10 text-2xl font-bold">404 - Page Not Found</h1>} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default App;
