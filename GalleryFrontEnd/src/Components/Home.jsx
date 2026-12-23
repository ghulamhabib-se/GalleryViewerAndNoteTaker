import FileUpload from "./FileUpload";
import NoteTaker from "./NoteTaker";

function Home() {
    return (
        <>
           <div className="flex gap-5">
                <NoteTaker />
                <FileUpload />
           </div>
        </>
    )
}
export default Home;