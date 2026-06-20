let posts = [
  {
    author: "Bharath Reddy",
    username: "@bharath.dev",
    avatar: "https://i.pravatar.cc/100?img=12",
    text: "Building Connectify Dark — a premium Instagram-style social media platform for my internship task.",
    tags: "#WebDevelopment #Internship #JavaScript",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    likes: 245,
    liked: false,
    saved: false,
    comments: ["Premium UI 🔥", "Looks professional!"]
  },
  {
    author: "Priya Sharma",
    username: "@priya.ui",
    avatar: "https://i.pravatar.cc/100?img=7",
    text: "Dark mode social UI with smooth interactions and clean visual hierarchy.",
    tags: "#UIDesign #Frontend #SocialMedia",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    likes: 180,
    liked: false,
    saved: false,
    comments: ["Clean design!", "This looks modern"]
  }
];

function displayPosts(list = posts) {
  const container = document.getElementById("posts");
  container.innerHTML = "";

  list.forEach((post, index) => {
    container.innerHTML += `
      <article class="post">
        <div class="post-header">
          <div class="post-user">
            <img src="${post.avatar}">
            <div>
              <h4>${post.author} ✔</h4>
              <span>${post.username} • just now</span>
            </div>
          </div>
          <div class="menu" onclick="toast('Post options opened')">⋯</div>
        </div>

        <div class="post-body">
          <p>${post.text}</p>
          <p class="tags">${post.tags}</p>

          ${post.image ? `
            <div class="post-img-wrap">
              <img src="${post.image}" ondblclick="doubleLike(${index})">
              <div class="heart-pop" id="heart-${index}">❤️</div>
            </div>
          ` : ""}
        </div>

        <div class="post-stats">
          <span>${post.likes} likes</span>
          <span>${post.comments.length} comments</span>
        </div>

        <div class="actions">
          <button class="${post.liked ? "active" : ""}" onclick="likePost(${index})">
            ${post.liked ? "❤️" : "🤍"} Like
          </button>
          <button onclick="focusComment(${index})">💬 Comment</button>
          <button onclick="sharePost(${index})">📤 Share</button>
          <button class="${post.saved ? "active" : ""}" onclick="savePost(${index})">
            🔖 ${post.saved ? "Saved" : "Save"}
          </button>
        </div>

        <div class="comments">
          ${post.comments.map(c => `<div class="comment">${c}</div>`).join("")}
          <input class="comment-input" id="comment-${index}" placeholder="Add a comment..." onkeydown="commentEnter(event, ${index})">
        </div>
      </article>
    `;
  });

  document.getElementById("postCount").textContent = posts.length;
}

function openModal() {
  document.getElementById("modal").style.display = "flex";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

function createPost() {
  const text = document.getElementById("postText").value.trim();
  const image = document.getElementById("imageUrl").value.trim();
  const tags = document.getElementById("postTags").value.trim();

  if (!text) {
    toast("Write a caption first");
    return;
  }

  posts.unshift({
    author: "Bharath Reddy",
    username: "@bharath.dev",
    avatar: "https://i.pravatar.cc/100?img=12",
    text,
    tags: tags || "#Connectify",
    image,
    likes: 0,
    liked: false,
    saved: false,
    comments: []
  });

  document.getElementById("postText").value = "";
  document.getElementById("imageUrl").value = "";
  document.getElementById("postTags").value = "";

  closeModal();
  displayPosts();
  toast("Post created successfully");
}

function likePost(index) {
  posts[index].liked = !posts[index].liked;
  posts[index].likes += posts[index].liked ? 1 : -1;
  displayPosts();
}

function doubleLike(index) {
  if (!posts[index].liked) {
    posts[index].liked = true;
    posts[index].likes++;
  }

  displayPosts();

  setTimeout(() => {
    const heart = document.getElementById(`heart-${index}`);
    if (heart) heart.classList.add("show");
  }, 50);

  toast("Post liked ❤️");
}

function focusComment(index) {
  document.getElementById(`comment-${index}`).focus();
}

function commentEnter(event, index) {
  if (event.key === "Enter") {
    const input = document.getElementById(`comment-${index}`);
    const value = input.value.trim();

    if (!value) return;

    posts[index].comments.push(value);
    displayPosts();
    toast("Comment added");
  }
}

function sharePost(index) {
  toast(`Shared ${posts[index].author}'s post`);
}

function savePost(index) {
  posts[index].saved = !posts[index].saved;
  displayPosts();
  toast(posts[index].saved ? "Post saved" : "Removed from saved");
}

function follow(button, name) {
  if (button.textContent === "Follow") {
    button.textContent = "Following";
    button.style.background = "#22c55e";
    toast(`You followed ${name}`);
  } else {
    button.textContent = "Follow";
    button.style.background = "";
    toast(`You unfollowed ${name}`);
  }
}

function filterTag(tag) {
  const filtered = posts.filter(post =>
    post.tags.toLowerCase().includes(tag.toLowerCase())
  );

  displayPosts(filtered);
  toast(`Showing ${tag}`);
}

function toast(message) {
  const box = document.getElementById("toast");
  box.textContent = message;
  box.classList.add("show");

  setTimeout(() => {
    box.classList.remove("show");
  }, 2200);
}

displayPosts();