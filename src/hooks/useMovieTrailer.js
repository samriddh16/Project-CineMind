import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { API_OPTIONS } from "../utils/constants";
import { addTrailerVideo } from "../redux-store/moviesSlice";

const useMovieTrailer = (movieId) => {
    const dispatch = useDispatch();

    useEffect(() => {
        if (!movieId) return;

        const controller = new AbortController();

        const getMovieVideos = async () => {
            try {
                const response = await fetch(
                    `https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US`,
                    {
                        ...API_OPTIONS,
                        signal: controller.signal,
                    }
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch movie trailer");
                }

                const json = await response.json();

                const youtubeTrailers = json.results.filter(
                    (video) =>
                        video.site === "YouTube" &&
                        video.type === "Trailer"
                );

                const trailer =
                    youtubeTrailers.find((video) => video.official) ??
                    youtubeTrailers[0];

                dispatch(addTrailerVideo(trailer ?? null));
            } catch (error) {
                if (error.name !== "AbortError") {
                    console.error("Trailer fetch error:", error);
                }
            }
        };

        getMovieVideos();

        return () => controller.abort();
    }, [movieId, dispatch]);
};

export default useMovieTrailer;