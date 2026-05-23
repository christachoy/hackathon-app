const form = document.querySelector("#idea-form");
const input = document.querySelector("#idea-input");
const list = document.querySelector("#idea-list");
const count = document.querySelector("#idea-count");

const storageKey = "hackathon-ideas";
let ideas = JSON.parse(localStorage.getItem(storageKey) || "[]");

function saveIdeas() {
  localStorage.setItem(storageKey, JSON.stringify(ideas));
}

function renderIdeas() {
  list.innerHTML = "";
  count.textContent = `${ideas.length} saved`;

  if (ideas.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = "No ideas yet. Add one above.";
    list.append(empty);
    return;
  }

  ideas.forEach((idea) => {
    const item = document.createElement("li");
    item.className = `idea-item${idea.starred ? " is-starred" : ""}`;

    const starButton = document.createElement("button");
    starButton.className = "star-button";
    starButton.type = "button";
    starButton.title = idea.starred ? "Unstar idea" : "Star idea";
    starButton.textContent = idea.starred ? "★" : "☆";
    starButton.addEventListener("click", () => {
      idea.starred = !idea.starred;
      saveIdeas();
      renderIdeas();
    });

    const text = document.createElement("span");
    text.textContent = idea.text;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.type = "button";
    deleteButton.title = "Delete idea";
    deleteButton.textContent = "×";
    deleteButton.addEventListener("click", () => {
      ideas = ideas.filter((savedIdea) => savedIdea.id !== idea.id);
      saveIdeas();
      renderIdeas();
    });

    item.append(starButton, text, deleteButton);
    list.append(item);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  ideas.unshift({
    id: crypto.randomUUID(),
    text,
    starred: false,
  });

  input.value = "";
  saveIdeas();
  renderIdeas();
});

renderIdeas();
