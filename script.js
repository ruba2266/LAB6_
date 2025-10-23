const likeBtn = document.getElementById("likeBtn");
const dislikeBtn = document.getElementById("dislikeBtn");
const likeCount = document.getElementById("likeCount");
const dislikeCount = document.getElementById("dislikeCount");
const commentInput = document.getElementById("commentInput");
const submitBtn = document.getElementById("submitBtn");
const clearBtn = document.getElementById("clearBtn");
const commentsDiv = document.getElementById("comments");
const resetBtn = document.getElementById("resetBtn");

// Initial values
let likes = parseInt(getCookie("likes")) || 0;
let dislikes = parseInt(getCookie("dislikes")) || 0;
let userVoted = getCookie("vote");
let userCommented = getCookie("comment");
let comments = JSON.parse(getCookie("comments") || "[]");

// Update UI
updateUI();

likeBtn.addEventListener("click", () => handleVote("like"));
dislikeBtn.addEventListener("click", () => handleVote("dislike"));

submitBtn.addEventListener("click", () => {
  if (userCommented) {
    alert("You already commented!");
    return;
  }
  const comment = commentInput.value.trim();
  if (comment) {
    comments.push(comment);
    setCookie("comments", JSON.stringify(comments));
    setCookie("comment", true);
    renderComments();
    commentInput.value = "";
  }
});

clearBtn.addEventListener("click", () => (commentInput.value = ""));

resetBtn.addEventListener("click", () => {

  ["vote", "comment", "comments", "likes", "dislikes"].forEach(deleteCookie);

  likes = 0;
  dislikes = 0;
  comments = [];
  userVoted = null;
  userCommented = null;

  alert("Everything has been reset!");
  updateUI();
});


function handleVote(type) {
  if (userVoted) {
    alert("You already voted!");
    return;
  }
  if (type === "like") {
    likes++;
    setCookie("likes", likes);
  } else {
    dislikes++;
    setCookie("dislikes", dislikes);
  }
  userVoted = true;
  setCookie("vote", type);
  updateUI();
}

function updateUI() {
  likeCount.textContent = likes;
  dislikeCount.textContent = dislikes;
  renderComments();
}

function renderComments() {
  commentsDiv.innerHTML = comments.length
    ? comments.map(c => `<p>💬 ${c}</p>`).join("")
    : "<p>No comments yet.</p>";
}

// Cookie utilities
function setCookie(name, value, days = 1) {
  const d = new Date();
  d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${value};expires=${d.toUTCString()};path=/`;
}

function getCookie(name) {
  const cookies = document.cookie.split("; ");
  for (let c of cookies) {
    const [key, val] = c.split("=");
    if (key === name) return val;
  }
  return null;
}

function deleteCookie(name) {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
}
