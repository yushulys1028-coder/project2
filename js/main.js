const themeBtn = document.querySelector("#themeBtn");
const html = document.documentElement;
const catList = document.querySelector("#catList");
const savedCount = document.querySelector("#savedCount");

// Switch between light and dark mode.
function toggleTheme() {
    const isDark = html.getAttribute("data-bs-theme") === "dark";

    if (isDark) {
        html.setAttribute("data-bs-theme", "light");
        themeBtn.textContent = "Dark mode";
        themeBtn.setAttribute("aria-pressed", "false");
    } else {
        html.setAttribute("data-bs-theme", "dark");
        themeBtn.textContent = "Light mode";
        themeBtn.setAttribute("aria-pressed", "true");
    }
}

themeBtn.addEventListener("click", toggleTheme);

// Create the HTML for one cat card.
function cardHTML(cat) {
    return `
        <div class="col-12 md:col-6 lg:col-3">
            <article class="card cat-card">
                <img class="card-img-top"
                    src="${cat.image}"
                    alt="AI-generated portrait of a seated ${cat.title} cat">

                <div class="card-body">
                    <p class="category">${cat.category}</p>
                    <h3>${cat.title}</h3>
                    <p class="cat-description">${cat.description}</p>

                    <div class="card-actions">
                        <a class="btn-solid theme-primary"
                            href="detail.html?id=${cat.id}"
                            aria-label="View details about ${cat.title}">
                            View details
                        </a>

                        <button class="btn-subtle soft-button save-btn"
                            type="button"
                            data-id="${cat.id}"
                            aria-label="Save ${cat.title}"
                            aria-pressed="false">
                            Save
                        </button>
                    </div>
                </div>
            </article>
        </div>
    `;
}

// Toggle the selected button and update the saved count.
function toggleSave(event) {
    const button = event.target.closest(".save-btn");

    if (!button) {
        return;
    }

    const isSaved = button.classList.toggle("is-saved");

    button.textContent = isSaved ? "Saved" : "Save";
    button.setAttribute("aria-pressed", String(isSaved));

    savedCount.textContent =
        catList.querySelectorAll(".save-btn.is-saved").length;
}

if (catList) {
    catList.innerHTML = cats.map(cardHTML).join("");
    catList.addEventListener("click", toggleSave);
}