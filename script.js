// APPROACH: Use addEventListener to toggle display between 'none' and 'block'
const btn = document.getElementById("toggleBtn");
const moreInfo = document.getElementById("moreInfo");

btn.addEventListener("click", function () {
    if (moreInfo.style.display === "none") {
        moreInfo.style.display = "block";
        btn.textContent = "Show Less";
    } else {
        moreInfo.style.display = "none";
        btn.textContent = "Show More About Me";
    }
});
const toggleButton = document.getElementById("theme-toggle");

toggleButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        toggleButton.textContent = "☀️ Light Mode";
    } else {
        toggleButton.textContent = "🌙 Dark Mode";
    }
});
const username = "kenza-39";

const status = document.getElementById("github-status");
const repoContainer = document.getElementById("github-repos");

async function loadGitHubRepos() {
    try {
        status.textContent = "Loading repositories...";

        const response = await fetch(
            `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`
        );

        if (!response.ok) {
            throw new Error("Unable to fetch GitHub repositories.");
        }

        const repos = await response.json();

        status.textContent = "";

        if (repos.length === 0) {
            status.textContent = "No repositories found.";
            return;
        }

        repos.forEach(repo => {
            const card = document.createElement("div");
            card.className = "repo-card";

            card.innerHTML = `
                <h3>${repo.name}</h3>
                <p>${repo.description || "No description available."}</p>
                <p>⭐ ${repo.stargazers_count} | ${repo.language || "Not specified"}</p>
                <a href="${repo.html_url}" target="_blank">
                    View Repository
                </a>
            `;

            repoContainer.appendChild(card);
        });

    } catch (error) {
        status.textContent =
            "Sorry, GitHub repositories could not be loaded. Please try again later.";
        console.error(error);
    }
}

loadGitHubRepos();