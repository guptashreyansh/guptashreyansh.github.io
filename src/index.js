import "./assets";
import "./style.css";
import { blogPosts } from "./blog-data.js";

// Initialize Prism.js for syntax highlighting on blog post pages
function initializeSyntaxHighlighting() {
  if (document.querySelector('.blog-post-body pre code')) {
    // Prism.js is loaded via CDN in the blog post template
    // Wait for it to be available
    if (typeof window.Prism !== 'undefined') {
      window.Prism.highlightAll();
    } else {
      // Retry after a short delay if Prism isn't loaded yet
      setTimeout(() => {
        if (typeof window.Prism !== 'undefined') {
          window.Prism.highlightAll();
        }
      }, 100);
    }
  }
}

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
    } else if (window.location.pathname.startsWith("/blog/")) {
      // Initialize syntax highlighting on blog post pages
      initializeSyntaxHighlighting();
    }
  });
}

main();
