const VideoTitle = ({ title, overview }) => {
    return (
        <div className="absolute inset-0 z-10 flex items-center bg-gradient-to-r from-black via-black/60 to-transparent px-6 md:px-16">
            <div className="w-full max-w-xl text-white">
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4">
                    {title}
                </h1>

                <p className="hidden md:block text-base lg:text-lg leading-relaxed mb-6 line-clamp-4">
                    {overview}
                </p>

                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 rounded-md bg-white px-5 py-2.5 md:px-8 md:py-3 text-base md:text-lg font-semibold text-black hover:bg-gray-200 transition">
                        <span>▶</span>
                        Play
                    </button>

                    <button className="flex items-center gap-2 rounded-md bg-gray-500/70 px-5 py-2.5 md:px-8 md:py-3 text-base md:text-lg font-semibold text-white hover:bg-gray-500 transition">
                        <span>ⓘ</span>
                        More Info
                    </button>
                </div>
            </div>
        </div>
    );
};

export default VideoTitle;