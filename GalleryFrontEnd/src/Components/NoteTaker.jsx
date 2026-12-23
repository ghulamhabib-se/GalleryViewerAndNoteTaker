function NoteTaker() {
    function handleSubmit(e) {
        e.preventDefault();
    }

    return (
        <div className="flex flex-col w-full md:w-1/2 mt-10 p-6 bg-zinc-900 text-white rounded-xl shadow-lg gap-4">
            <h1 className="bg-yellow-800 text-xl font-bold px-4 py-2 rounded-lg text-center">
                Note Taker
            </h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                    type="text"
                    name="title"
                    placeholder="Here Your Title Goes"
                    className="p-3 rounded-lg bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-400 focus:outline-none focus:border-yellow-600"
                />
                <textarea
                    name="content"
                    rows="5"
                    placeholder="Write your note..."
                    className="resize-none p-3 rounded-lg bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-400 focus:outline-none focus:border-yellow-600"
                ></textarea>
                <input
                    type="submit"
                    value="Save Note"
                    className="bg-yellow-700 hover:bg-yellow-600 text-white font-semibold py-2 px-4 rounded-lg cursor-pointer transition"
                />
            </form>
        </div>
    );
}

export default NoteTaker;
