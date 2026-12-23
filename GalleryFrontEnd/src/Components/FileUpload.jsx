import { useEffect } from "react";
import axios from 'axios'
function FileUpload() {
    const fileUrl ="backendUlr";
    const HandleFileUpload=async (e)=>{
        e.preventDefault();
        const respose=axios.post(url);
    }
    return (
        <>
            <div className="flex flex-col w-[50%] mt-10 p-6 bg-zinc-900 text-white justify-between rounded-xl shadow-lg gap-2">
                <h1 className="bg-yellow-800 text-xl font-bold px-4 py-2 rounded-lg text-center">
                    File Uploader
                </h1>
                <form action="" onSubmit={postData} className="flex  flex-col gap-4">
                    <input
                        type="file"
                        className="p-3 rounded-lg mb-20 bg-zinc-800 border-2 border-dashed border-zinc-700 text-zinc-300 cursor-pointer hover:border-yellow-600 transition
                        file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-yellow-700 file:text-white hover:file:bg-yellow-600 file:cursor-pointer"
                    />
                    <input
                        type="submit"
                        className="bg-yellow-700 hover:bg-yellow-600 text-white font-semibold py-2 px-4 rounded-lg cursor-pointer transition"
                    />
                </form>
            </div>
        </>
    )
}
export default FileUpload;
