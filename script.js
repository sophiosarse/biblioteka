const container = document.getElementById("posts-container");
const loading = document.getElementById("loading");
const message = document.getElementById("message");

const getPostBtn = document.getElementById("getPostBtn");
const getAllBtn = document.getElementById("getAllBtn");

function showLoading(show) {
    loading.style.display = show ? "block" : "none";
}

function clearUI() {
    container.innerHTML = "";
    message.textContent = "";
}

function createCard(post) {
    return `
    <div class="card">
      <h3>${post.title}</h3>
      <p>${post.body}</p>
    </div>
  `;
}
getPostBtn.addEventListener("click", async () => {
    const id = document.getElementById("postId").value;

    clearUI();

    if (!id) {
        message.textContent = "Please enter a Post ID.";
        return;
    }

    showLoading(true);

    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

        if (!response.ok) {
            throw new Error("Post not found");
        }

        const data = await response.json();

        // JSONPlaceholder returns empty object if ID doesn't exist
        if (!data.id) {
            message.textContent = "Post not found.";
        } else {
            container.innerHTML = createCard(data);
        }

    } catch (error) {
        message.textContent = "Post not found.";
    }

    showLoading(false);
});

getAllBtn.addEventListener("click", async () => {
    clearUI();
    showLoading(true);

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        const posts = await response.json();

        posts.forEach(post => {
            container.innerHTML += createCard(post);
        });

    } catch (error) {
        message.textContent = "Error fetching posts.";
    }

    showLoading(false);
});