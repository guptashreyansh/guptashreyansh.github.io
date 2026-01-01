const blogPosts = [
  {
    id: 'understanding-react-hooks',
    title: 'Understanding React Hooks: A Deep Dive into useState and useEffect',
    date: '2024-01-15',
    summary: 'Explore the fundamentals of React Hooks, focusing on useState and useEffect. Learn how these powerful hooks can simplify your component logic and improve code reusability.',
    content: `
      <p>React Hooks revolutionized the way we write React components. Introduced in React 16.8, hooks allow you to use state and other React features without writing a class component.</p>
      
      <h2>What are React Hooks?</h2>
      <p>Hooks are functions that let you "hook into" React state and lifecycle features from function components. They provide a more direct API to the React concepts you already know: props, state, context, refs, and lifecycle.</p>
      
      <h2>The useState Hook</h2>
      <p>The useState hook is one of the most commonly used hooks. It allows you to add state to functional components. Here's a simple example:</p>
      
      <pre><code>import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    &lt;div&gt;
      &lt;p&gt;You clicked {count} times&lt;/p&gt;
      &lt;button onClick={() =&gt; setCount(count + 1)}&gt;
        Click me
      &lt;/button&gt;
    &lt;/div&gt;
  );
}</code></pre>
      
      <p>The useState hook returns a pair: the current state value and a function that lets you update it. You can call this function from an event handler or somewhere else.</p>
      
      <h2>The useEffect Hook</h2>
      <p>The useEffect hook lets you perform side effects in function components. It serves the same purpose as componentDidMount, componentDidUpdate, and componentWillUnmount combined in React classes.</p>
      
      <pre><code>import React, { useState, useEffect } from 'react';

function Example() {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    document.title = \`You clicked \${count} times\`;
  });
  
  return (
    &lt;div&gt;
      &lt;p&gt;You clicked {count} times&lt;/p&gt;
      &lt;button onClick={() =&gt; setCount(count + 1)}&gt;
        Click me
      &lt;/button&gt;
    &lt;/div&gt;
  );
}</code></pre>
      
      <h2>Best Practices</h2>
      <ul>
        <li>Only call hooks at the top level of your function</li>
        <li>Don't call hooks inside loops, conditions, or nested functions</li>
        <li>Use multiple useState calls for different pieces of state</li>
        <li>Clean up effects to prevent memory leaks</li>
      </ul>
      
      <p>Understanding these fundamental hooks is crucial for modern React development. They provide a cleaner, more intuitive way to manage component state and side effects.</p>
    `,
    categories: ['React', 'JavaScript', 'Frontend']
  },
  {
    id: 'building-restful-apis',
    title: 'Building RESTful APIs with Ruby on Rails: Best Practices and Patterns',
    date: '2024-01-10',
    summary: 'Learn how to design and implement robust RESTful APIs using Ruby on Rails. Discover best practices for authentication, error handling, and API versioning.',
    content: `
      <p>Ruby on Rails provides an excellent framework for building RESTful APIs. With its convention-over-configuration philosophy, Rails makes it easy to create well-structured, maintainable APIs.</p>
      
      <h2>What is REST?</h2>
      <p>REST (Representational State Transfer) is an architectural style for designing networked applications. A RESTful API uses HTTP requests to access and use data, following specific principles:</p>
      <ul>
        <li>Stateless: Each request contains all the information needed to process it</li>
        <li>Client-Server: Clear separation between client and server</li>
        <li>Cacheable: Responses can be cached to improve performance</li>
        <li>Uniform Interface: Consistent way of interacting with resources</li>
      </ul>
      
      <h2>Rails API Setup</h2>
      <p>When building an API-only Rails application, you can use the <code>--api</code> flag:</p>
      
      <pre><code>rails new my_api --api</code></pre>
      
      <p>This creates a lightweight Rails application optimized for API development, removing unnecessary middleware and views.</p>
      
      <h2>RESTful Routes</h2>
      <p>Rails follows REST conventions for routing. Here's a typical resource route:</p>
      
      <pre><code>Rails.application.routes.draw do
  resources :articles
end</code></pre>
      
      <p>This single line creates all the standard REST routes:</p>
      <ul>
        <li>GET /articles - index</li>
        <li>GET /articles/:id - show</li>
        <li>POST /articles - create</li>
        <li>PATCH/PUT /articles/:id - update</li>
        <li>DELETE /articles/:id - destroy</li>
      </ul>
      
      <h2>JSON Responses</h2>
      <p>Rails makes it easy to render JSON responses. You can use the <code>render json:</code> method in your controllers:</p>
      
      <pre><code>class ArticlesController &lt; ApplicationController
  def index
    @articles = Article.all
    render json: @articles
  end
  
  def show
    @article = Article.find(params[:id])
    render json: @article
  end
end</code></pre>
      
      <h2>Error Handling</h2>
      <p>Proper error handling is crucial for API development. Rails provides several ways to handle errors:</p>
      
      <pre><code>class ApplicationController &lt; ActionController::API
  rescue_from ActiveRecord::RecordNotFound, with: :not_found
  rescue_from ActiveRecord::RecordInvalid, with: :unprocessable_entity
  
  private
  
  def not_found
    render json: { error: 'Resource not found' }, status: :not_found
  end
  
  def unprocessable_entity(exception)
    render json: { errors: exception.record.errors }, status: :unprocessable_entity
  end
end</code></pre>
      
      <h2>Authentication</h2>
      <p>For API authentication, consider using JWT (JSON Web Tokens) or API keys. Here's a simple example using JWT:</p>
      
      <pre><code>class Api::V1::AuthController &lt; ApplicationController
  def login
    user = User.find_by(email: params[:email])
    if user && user.authenticate(params[:password])
      token = JWT.encode({ user_id: user.id }, Rails.application.secrets.secret_key_base)
      render json: { token: token }
    else
      render json: { error: 'Invalid credentials' }, status: :unauthorized
    end
  end
end</code></pre>
      
      <h2>API Versioning</h2>
      <p>Versioning your API is important for maintaining backward compatibility. Rails makes this easy with namespaced routes:</p>
      
      <pre><code>Rails.application.routes.draw do
  namespace :api do
    namespace :v1 do
      resources :articles
    end
  end
end</code></pre>
      
      <p>By following these patterns and best practices, you can build robust, maintainable RESTful APIs with Ruby on Rails that scale with your application's needs.</p>
    `,
    categories: ['Ruby on Rails', 'Backend', 'API']
  }
];

module.exports = { blogPosts };

