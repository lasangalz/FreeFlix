```javascript
document.addEventListener("DOMContentLoaded", () => {

    const player = document.getElementById("moviePlayer");
    const playerContainer = document.getElementById("playerContainer");
    const closePlayer = document.getElementById("closePlayer");
    const nowPlaying = document.getElementById("nowPlaying");

    const cards = document.querySelectorAll(".video-card");
    const searchBar = document.getElementById("searchBar");
    const noResults = document.getElementById("noResults");

    // SEARCH MOVIES
    searchBar.addEventListener("input", () => {

        const search = searchBar.value.toLowerCase().trim();
        let visibleMovies = 0;

        cards.forEach(card => {

            const title = card.querySelector("h2")
                .textContent.toLowerCase();

            const matches = title.includes(search);

            card.style.display = matches ? "" : "none";

            if (matches) {
                visibleMovies++;
            }

        });

        noResults.hidden = visibleMovies !== 0;

    });


    // OPEN MOVIE PLAYER
    cards.forEach(card => {

        card.addEventListener("click", () => {

            const videoURL = card.dataset.video;

            if (!videoURL) {
                alert("No authorised video source has been added for this movie yet.");
                return;
            }

            const title = card.querySelector("h2").textContent;

            nowPlaying.textContent = title;

            playerContainer.hidden = false;

            player.src = videoURL;

            player.load();

            player.play().catch(() => {
                console.log("Press play to start the video.");
            });

            playerContainer.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });


    // CLOSE PLAYER
    closePlayer.addEventListener("click", () => {

        player.pause();

        player.removeAttribute("src");

        player.load();

        playerContainer.hidden = true;

    });

});
```
