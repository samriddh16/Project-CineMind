import { useSelector } from "react-redux";
import useMovieTrailer from "../hooks/useMovieTrailer";

const VideoBackground = ({ movieId }) => {
    const trailerVideo = useSelector(
        (store) => store.movies?.trailerVideo
    );

    useMovieTrailer(movieId);

    if (!trailerVideo?.key) {
        return (
            <div className="absolute inset-0 bg-gray-900" />
        );
    }

    return (
        <div className="absolute inset-0 z-0 overflow-hidden">
            <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube.com/embed/${trailerVideo.key}?autoplay=1&mute=1&controls=0&loop=1&playlist=${trailerVideo.key}&playsinline=1&rel=0`}
                title="Movie trailer"
                allow="autoplay; encrypted-media; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
            />
        </div>
    );
};

export default VideoBackground;