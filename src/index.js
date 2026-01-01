import "./assets";
import "./style.css";
import { blogPosts } from "./blog-data.js";

// Dark mode functionality
function initDarkMode() {
  const themeToggle = document.getElementById('theme-toggle');
  const html = document.documentElement;
  
  // Check for saved theme preference or default to light mode
  const savedTheme = localStorage.getItem('theme') || 'light';
  html.setAttribute('data-theme', savedTheme);
  
  // Update toggle icon
  updateThemeIcon(savedTheme);
  
  // Toggle theme on button click
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = html.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      updateThemeIcon(newTheme);
    });
  }
}

function updateThemeIcon(theme) {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;
  
  const sunIcon = themeToggle.querySelector('.sun-icon');
  const moonIcon = themeToggle.querySelector('.moon-icon');
  
  if (theme === 'dark') {
    if (sunIcon) sunIcon.style.display = 'none';
    if (moonIcon) moonIcon.style.display = 'block';
  } else {
    if (sunIcon) sunIcon.style.display = 'block';
    if (moonIcon) moonIcon.style.display = 'none';
  }
}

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
  // Initialize dark mode immediately to prevent flash
  initDarkMode();
  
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
