const fs = require('fs');
const path = require('path');

/**
 * Loads all blog posts from the articles directory
 * Each article should have:
 * - meta.json (id, title, date, summary, categories)
 * - content.html (the article HTML content)
 */
function loadBlogPosts() {
  const articlesDir = path.join(__dirname, 'articles');
  const articles = [];
  
  if (!fs.existsSync(articlesDir)) {
    console.warn('Articles directory not found:', articlesDir);
    return [];
  }
  
  const articleDirs = fs.readdirSync(articlesDir, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name);
  
  for (const articleDir of articleDirs) {
    const articlePath = path.join(articlesDir, articleDir);
    const metaPath = path.join(articlePath, 'meta.json');
    const contentPath = path.join(articlePath, 'content.html');
    
    if (!fs.existsSync(metaPath) || !fs.existsSync(contentPath)) {
      console.warn(`Skipping ${articleDir}: missing meta.json or content.html`);
      continue;
    }
    
    try {
      const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
      const content = fs.readFileSync(contentPath, 'utf8');
      
      articles.push({
        id: meta.id || articleDir,
        title: meta.title,
        date: meta.date,
        summary: meta.summary,
        categories: meta.categories || [],
        content: content.trim(),
      });
    } catch (error) {
      console.error(`Error loading article ${articleDir}:`, error);
    }
  }
  
  // Sort by date (newest first)
  articles.sort((a, b) => new Date(b.date) - new Date(a.date));
  
  return articles;
}

module.exports = { loadBlogPosts };

