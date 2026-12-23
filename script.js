const repositoryList = document.querySelector("#repositories");
const statusMessage = document.querySelector("#status");

function createRepositoryItem(repository) {
  const item = document.createElement("li");
  item.className = "repository";

  const link = document.createElement("a");
  link.href = repository.url;
  link.textContent = repository.name;

  const description = document.createElement("p");
  description.textContent = repository.description;

  const date = document.createElement("time");
  date.dateTime = repository.starredAt;
  date.textContent = `Starred ${new Date(`${repository.starredAt}T00:00:00`).toLocaleDateString()}`;

  item.append(link, description, date);
  return item;
}

async function renderRepositories() {
  statusMessage.textContent = "Loading starred repositories…";

  try {
    const response = await fetch("./events.json");
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const repositories = await response.json();
    if (!Array.isArray(repositories)) {
      throw new Error("Repository data must be a list.");
    }

    repositoryList.replaceChildren(...repositories.map(createRepositoryItem));
    statusMessage.textContent = repositories.length
      ? ""
      : "No starred repositories yet.";
  } catch (error) {
    console.error("Could not load starred repositories:", error);
    statusMessage.textContent = "Unable to load starred repositories. Please try again later.";
  }
}

renderRepositories();
