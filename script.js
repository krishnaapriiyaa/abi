
const books = [
  {
    title: "ബാല്യകാലസഖി",
    author: "വൈക്കം മുഹമ്മദ് ബഷീർ",
    category: "Romance",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500",
    description: "മജീദിന്റെയും സുഹ്റയുടെയും ഹൃദയസ്പർശിയായ പ്രണയകഥ. മലയാളത്തിലെ ഏറ്റവും പ്രശസ്തമായ നോവലുകളിലൊന്ന്."
  },
  {
    title: "ഖസാക്കിന്റെ ഇതിഹാസം",
    author: "ഒ. വി. വിജയൻ",
    category: "Fiction",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500",
    description: "ഖസാക്ക് എന്ന സാങ്കൽപ്പിക ഗ്രാമത്തിന്റെ ജീവിതവും മനുഷ്യരുടെ അനുഭവങ്ങളും അവതരിപ്പിക്കുന്ന വിഖ്യാത നോവൽ."
  },
  {
    title: "രണ്ടാമൂഴം",
    author: "എം. ടി. വാസുദേവൻ നായർ",
    category: "Historical",
    image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=500",
    description: "മഹാഭാരതത്തിലെ ഭീമന്റെ കാഴ്ചപ്പാടിലൂടെ ഇതിഹാസത്തെ പുനരാവിഷ്കരിക്കുന്ന പ്രശസ്ത കൃതി."
  },
  {
    title: "ചെമ്മീൻ",
    author: "തകഴി ശിവശങ്കരപ്പിള്ള",
    category: "Romance",
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=500",
    description: "കടലോര ജീവിതവും പ്രണയവും വിശ്വാസങ്ങളും അവതരിപ്പിക്കുന്ന മലയാളത്തിലെ പ്രശസ്ത നോവൽ."
  },
  {
    title: "ഒരു ദേശത്തിന്റെ കഥ",
    author: "എസ്. കെ. പൊറ്റെക്കാട്ട്",
    category: "Classic",
    image: "https://images.unsplash.com/photo-1513001900722-370f803f498d?w=500",
    description: "ഒരു ദേശത്തിന്റെ സാമൂഹികവും സാംസ്കാരികവുമായ ജീവിതത്തെ മനോഹരമായി അവതരിപ്പിക്കുന്ന നോവൽ."
  },
  {
    title: "നാലുകെട്ട്",
    author: "എം. ടി. വാസുദേവൻ നായർ",
    category: "Classic",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=500",
    description: "കേരളത്തിലെ തറവാടിന്റെ പശ്ചാത്തലത്തിൽ കുടുംബബന്ധങ്ങളും സാമൂഹിക മാറ്റങ്ങളും അവതരിപ്പിക്കുന്ന കൃതി."
  },
  {
    title: "കയർ",
    author: "തകഴി ശിവശങ്കരപ്പിള്ള",
    category: "Historical",
    image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=500",
    description: "കേരളത്തിന്റെ സാമൂഹിക ചരിത്രവും തലമുറകളുടെ ജീവിതവും ആവിഷ്കരിക്കുന്ന മഹത്തായ നോവൽ."
  },
  {
    title: "മയ്യഴിപ്പുഴയുടെ തീരങ്ങളിൽ",
    author: "എം. മുകുന്ദൻ",
    category: "Fiction",
    image: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=500",
    description: "മയ്യഴിയുടെ ചരിത്രവും സംസ്കാരവും മനുഷ്യബന്ധങ്ങളും അവതരിപ്പിക്കുന്ന പ്രശസ്ത നോവൽ."
  }
];

let currentCategory = "All";

function displayBooks() {

  const search = document.getElementById("search")
    .value.toLowerCase().trim();

  const filtered = books.filter(book => {

    const matchesCategory =
      currentCategory === "All" ||
      book.category === currentCategory;

    const matchesSearch =
      book.title.toLowerCase().includes(search) ||
      book.author.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });

  const grid = document.getElementById("bookGrid");

  if (filtered.length === 0) {
    grid.innerHTML = "<p>നോവലുകൾ കണ്ടെത്താനായില്ല.</p>";
    return;
  }

  grid.innerHTML = filtered.map(book => {

    const index = books.indexOf(book);

    return `
      <div class="book-card">
        <img src="${book.image}" alt="${book.title}">
        <div class="book-info">
          <h3>${book.title}</h3>
          <p>എഴുത്തുകാരൻ: ${book.author}</p>
          <button class="details-btn"
            onclick="showDetails(${index})">
            കൂടുതൽ അറിയാം
          </button>
        </div>
      </div>
    `;

  }).join("");
}

function filterBooks(category, button) {

  currentCategory = category;

  document.querySelectorAll(".categories button")
    .forEach(btn => btn.classList.remove("active"));

  button.classList.add("active");

  displayBooks();
}

function showDetails(index) {

  const book = books[index];

  document.getElementById("modalTitle").textContent =
    book.title;

  document.getElementById("modalAuthor").textContent =
    "എഴുത്തുകാരൻ: " + book.author;

  document.getElementById("modalDescription").textContent =
    book.description;

  document.getElementById("modal").style.display = "flex";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

document.getElementById("modal").addEventListener("click", function(e) {
  if (e.target === this) closeModal();
});

displayBooks();
