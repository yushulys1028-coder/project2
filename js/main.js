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

const breedTitle = document.querySelector("#breedTitle");

// Display the cat selected through the detail page URL.
function showBreed() {
    const params = new URLSearchParams(window.location.search);
    const catId = Number(params.get("id"));

    const cat = cats.find(function (item) {
        return item.id === catId;
    }) || cats[0];

    document.title = cat.title + " | Purrfect Picks";

    breedTitle.textContent = cat.title;
    document.querySelector("#breedDescription").textContent =
        cat.description;

    const breedImage = document.querySelector("#breedImage");
    breedImage.src = cat.image;
    breedImage.alt =
        "AI-generated portrait of a seated " + cat.title + " cat";

    document.querySelector("#breedOverview").textContent =
        "The " + cat.title + " is a " + cat.category.toLowerCase() +
        " breed with a " + cat.size.toLowerCase() +
        " build. Its temperament is often described as " +
        cat.temperament.toLowerCase() + ".";

    document.querySelector("#profileName").textContent = cat.title;
    document.querySelector("#profileCoat").textContent = cat.category;
    document.querySelector("#profileSize").textContent = cat.size;
    document.querySelector("#profileTemperament").textContent =
        cat.temperament;

    document.querySelector("#breedPoints").innerHTML = `
        <li>Coat category: ${cat.category}</li>
        <li>Typical size: ${cat.size}</li>
        <li>General temperament: ${cat.temperament}</li>
    `;
}

if (breedTitle) {
    showBreed();
}

const readMoreBtn = document.querySelector("#readMoreBtn");
const extraInfo = document.querySelector("#extraInfo");

// Show or hide the additional overview text.
function toggleReadMore() {
    extraInfo.hidden = !extraInfo.hidden;

    if (extraInfo.hidden) {
        readMoreBtn.textContent = "Read more";
        readMoreBtn.setAttribute("aria-expanded", "false");
    } else {
        readMoreBtn.textContent = "Show less";
        readMoreBtn.setAttribute("aria-expanded", "true");
    }
}

if (readMoreBtn) {
    readMoreBtn.addEventListener("click", toggleReadMore);
}

const contactForm = document.querySelector("#contactForm");
const messageInput = document.querySelector("#message");
const charCount = document.querySelector("#charCount");
const formStatus = document.querySelector("#formStatus");

// Update the number of characters in the message.
function updateCharacterCount() {
    charCount.textContent =
        messageInput.value.length + " / 500 characters";
}

// Show feedback without sending or storing the form.
function handleContactSubmit(event) {
    event.preventDefault();

    formStatus.textContent =
        "Your form is complete. This is a demo, so no message was sent.";
}

// Clear previous feedback when the form is edited.
function clearFormStatus() {
    formStatus.textContent = "";
}

if (contactForm) {
    messageInput.addEventListener("input", updateCharacterCount);
    contactForm.addEventListener("submit", handleContactSubmit);
    contactForm.addEventListener("input", clearFormStatus);

    updateCharacterCount();
}