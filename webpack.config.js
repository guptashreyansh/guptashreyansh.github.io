const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");
const fs = require('fs');

// Load blog posts from articles directory
const { loadBlogPosts } = require('./src/blog-data-loader.cjs');
const blogPosts = loadBlogPosts();

// Generate blog-data.js once at startup (before webpack starts watching)
function generateBlogDataFile() {
  const blogPostsMetadata = blogPosts.map(post => ({
    id: post.id,
    title: post.title,
    date: post.date,
    summary: post.summary,
    categories: post.categories,
  }));
  const blogDataContent = `// Auto-generated from src/articles/ directory
export const blogPosts = ${JSON.stringify(blogPostsMetadata, null, 2)};
`;
  const outputPath = path.join(__dirname, 'src', 'blog-data.js');
  const currentContent = fs.existsSync(outputPath) 
    ? fs.readFileSync(outputPath, 'utf8') 
    : '';
  
  // Only write if content changed
  if (currentContent !== blogDataContent) {
    fs.writeFileSync(outputPath, blogDataContent);
  }
}

// Generate the file immediately
generateBlogDataFile();

// Helper function to format dates
function formatDate(dateString) {
  const date = new Date(dateString);
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
}

// Read the base template once
const templatePath = path.join(__dirname, 'src', 'blog-post-template.html');
const baseTemplate = fs.readFileSync(templatePath, 'utf8');

// Create blog post plugins
const blogPostPlugins = blogPosts.map(post => {
  const categoriesHtml = post.categories
    .map(category => `<span class="blog-category">${category}</span>`)
    .join('');
  
  // Replace template placeholders directly to avoid HTML escaping
  const templateContent = baseTemplate
    .replace(/\{\{BLOG_TITLE\}\}/g, post.title)
    .replace(/\{\{BLOG_DESCRIPTION\}\}/g, post.summary)
    .replace(/\{\{BLOG_DATE\}\}/g, formatDate(post.date))
    .replace(/\{\{BLOG_CATEGORIES\}\}/g, categoriesHtml)
    .replace(/\{\{BLOG_CONTENT\}\}/g, post.content.trim());
  
  return new HtmlWebpackPlugin({
    templateContent: templateContent,
    filename: `blog/${post.id}.html`,
    chunks: ['index'],
    minify: false,
  });
});

module.exports = (env) => ({
  entry: {
    index: './src/index.js',
    blog: './src/index.js',
  },
  mode: env.mode,
  ...(env.mode === "production" ? {} : { devtool: "inline-source-map" }),
  devServer: {
    static: {
      directory: path.join(__dirname, 'docs'),
      watch: true,
    },
    devMiddleware: {
      writeToDisk: (filePath) => {
        // Write HTML files to disk so they're accessible
        return /\.html$/.test(filePath);
      },
    },
    hot: true,
    port: 8080,
    open: false,
  },
  watchOptions: {
    ignored: [
      '**/blog-data.js',
      '**/node_modules/**',
      path.join(__dirname, 'src', 'blog-data.js'),
    ],
  },
  plugins: [
    // Regenerate blog-data.js when articles change (but ignore the file itself)
    {
      apply: (compiler) => {
        compiler.hooks.beforeCompile.tap('GenerateBlogData', () => {
          // Regenerate if articles changed, but this won't trigger recompilation
          // because blog-data.js is in watchOptions.ignored
          generateBlogDataFile();
        });
      },
    },
    new HtmlWebpackPlugin({
      template: 'src/index.html',
      chunks: ['index'],
    }),
    new HtmlWebpackPlugin({
      template: 'src/blog-index.html',
      filename: 'blog/index.html',
      chunks: ['blog'],
    }),
    ...blogPostPlugins,
    new MiniCssExtractPlugin({
      filename: "[name].[contenthash].css"
    }),
  ],
  output: {
    filename: `[name].${env.mode}.[contenthash].js`,
    path: path.resolve(__dirname, 'docs'),
    clean: env.mode === 'production', // Only clean in production to avoid issues in dev
    publicPath: '/',
  },
  module: {
    rules: [
      {
        test: /style\.css$/,
        use: [
          MiniCssExtractPlugin.loader,
          {
            loader: "css-loader", options: {
              // importLoaders: 1,
              // modules: true
            }
          },
          "postcss-loader"
        ]
      },
      {
        test: /\.(png|jpe?g|gif|svg)$/i,
        use: [
          {
            loader: 'file-loader',
            options: { name: "[name].[ext]", outputPath: "/assets/" }
          },
        ],
      },
    ]
  },
  optimization: {
    runtimeChunk: 'single',
    minimizer: [
      `...`,
      new CssMinimizerPlugin(),
    ]
  },
});
