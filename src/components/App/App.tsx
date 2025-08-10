import styles from "./App.module.css";
import { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";
import { getMovies } from "../../services/movieService";
import type { Movie } from "../../types/movie";
import SearchBar from "../SearchBar/SearchBar";
import MovieGrid from "../MovieGrid/MovieGrid";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieModal from "../MovieModal/MovieModal";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import ReactPaginate from "react-paginate";

export default function App() {
  const [userQuery, setUserQuery] = useState("");
  const [page, setPage] = useState(1);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const handleSelect = (movie: Movie) => {
    setIsOpen(true);
    setSelectedMovie(movie);
  };

  const { data, isLoading, isError, isSuccess } = useQuery({
    queryKey: ["movie", userQuery, page],
    queryFn: () => getMovies(userQuery, page),
    enabled: userQuery !== "",
    placeholderData: keepPreviousData,
  });

  const totalPages = data?.total_pages || 0;

  useEffect(() => {
    if (isSuccess && data?.results.length === 0) {
      toast.error("No movies found for your request.");
    }
  }, [isSuccess, data]);

  const handleSearch = async (newTitle: string) => {
    setUserQuery(newTitle);
    setPage(1);
  };

  return (
    <div className={styles.app}>
      <Toaster />
      <SearchBar onSubmit={handleSearch} />
      {isSuccess && totalPages > 1 && (
        <ReactPaginate
          nextLabel="→"
          previousLabel="←"
          pageRangeDisplayed={5}
          marginPagesDisplayed={1}
          pageCount={totalPages}
          forcePage={page - 1}
          onPageChange={({ selected }) => setPage(selected + 1)}
          containerClassName={styles.pagination}
          activeClassName={styles.active}
        />
      )}
      {isLoading && <Loader />}
      <MovieGrid movies={data?.results ?? []} onSelect={handleSelect} />
      {isError && <ErrorMessage />}
      {isOpen && (
        <MovieModal
          onClose={() => {
            setIsOpen(false);
            setSelectedMovie(null);
          }}
          movie={selectedMovie}
        />
      )}
    </div>
  );
}
