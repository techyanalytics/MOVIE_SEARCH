const API_KEY = "9a6c4469";  // your OMDb key
const btn = document.getElementById("searchBtn");
const input = document.getElementById("movieInput");
const msg = document.getElementById("message");
const card = document.getElementById("movieCard");

btn.addEventListener("click", searchMovie);

async function searchMovie() {
    const name = input.value.trim();

    msg.textContent = "";
    card.classList.add("hidden");

    if (!name) {
        msg.textContent = "ERROR: Enter a movie name!";
        return;
    }

    msg.textContent = "Fetching movie info...";

    try {
        const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&t=${name}`);
        const data = await res.json();

        if (data.Response === "False") {
            msg.textContent = "Movie Not Found!";
            return;
        }

        msg.textContent = "";

        document.getElementById("poster").src = data.Poster !== "N/A" ? data.Poster : "";
        document.getElementById("title").textContent = data.Title;
        document.getElementById("year").textContent = "Year: " + data.Year;
        document.getElementById("genre").textContent = "Genre: " + data.Genre;
        document.getElementById("rating").textContent = "IMDB: " + data.imdbRating;
        document.getElementById("director").textContent = "Director: " + data.Director;
        document.getElementById("actors").textContent = "Actors: " + data.Actors;
        document.getElementById("plot").textContent = "Plot: " + data.Plot;

        card.classList.remove("hidden");

    } catch (err) {
        msg.textContent = "ERROR: Something went wrong!";
    }
}
