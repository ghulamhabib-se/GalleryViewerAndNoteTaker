import FileUpload from "./FileUpload";
import NoteTaker from "./NoteTaker";

function Home() {
    return (
        <>
           <div className="flex">
                <NoteTaker />
                <FileUpload />
           </div>
        </>
    )
}
export default Home;