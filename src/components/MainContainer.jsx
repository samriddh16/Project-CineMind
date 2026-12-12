import { useSelector } from "react-redux";
import VideoBackground from "./VideoBackground.jsx";
import VideoTitle from "./VideoTitle.jsx";

const MainContainer = () => {
    const movies = useSelector(
        (store) => store.movies?.nowPlayingMovies
    );

    if (!movies || movies.length === 0) return null;

    const mainMovie = movies[3] ?? movies[0];

    const { original_title, overview, id } = mainMovie;

    return (
        <div className="relative w-full aspect-video bg-black overflow-hidden">
            <VideoBackground movieId={id} />

            <VideoTitle
                title={original_title}
                overview={overview}
            />
        </div>
    );
};

export default MainContainer;