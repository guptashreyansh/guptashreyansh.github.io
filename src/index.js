import "./assets";
import "./style.css";
import { blogPosts } from "./blog-data.js";

function formatDate(dateString) {
  const date = new Date(dateString);
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
}

function getBlogPreviewContainer() {
  return document.querySelector("#blog-preview-container");
}

function getBlogListContainer() {
  return document.querySelector("#blog-list-container");
}

function createBlogPreview(post) {
  const container = document.createElement("div");
  container.classList.add("blog-card");
  
  const html = `
    <h3 class="blog-title">
      <a href="/blog/${post.id}.html">${post.title}</a>
    </h3>
    <div class="blog-content">
      <div class="blog-date">${formatDate(post.date)}</div>
      <p class="blog-description">${post.summary}</p>
      <div class="flex flex-wrap gap-2 mt-3">
        ${post.categories.map(category => `<span class="blog-category">${category}</span>`).join("")}
      </div>
    </div>
  `;

  container.innerHTML = html;
  return container;
}

function displayBlogPreviews() {
  const container = getBlogPreviewContainer();
  if (!container) return;
  
  container.innerHTML = "";
  // Show latest 3 posts on home page
  blogPosts.slice(0, 3).forEach(post => {
    container.appendChild(createBlogPreview(post));
  });
}

function displayAllBlogPosts() {
  const container = getBlogListContainer();
  if (!container) return;
  
  container.innerHTML = "";
  blogPosts.forEach(post => {
    container.appendChild(createBlogPreview(post));
  });
}

function main() {
  window.addEventListener("load", () => {
    if (window.location.pathname === "/blog" || window.location.pathname === "/blog/") {
      displayAllBlogPosts();
    } else if (window.location.pathname === "/" || window.location.pathname === "/index.html") {
      displayBlogPreviews();
    }
  });
}

main();
