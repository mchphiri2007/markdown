import React, { useState } from 'react';
import './App.css';
import MarkdownText from './components/MarkdownText';
import meImage from './me.png';

const posts = [
  {
    id: 1,
    title: "Getting Started with Markdown",
    date: "February 25, 2026",
    excerpt: "Markdown is a lightweight markup language that lets you format text using plain characters...",
    content: `# Getting Started with Markdown

Markdown is a lightweight markup language that lets you format text using plain characters. It's widely used for writing documentation, blog posts, and README files.

## Why Markdown?

- **Simple** — easy to learn in minutes
- **Portable** — works everywhere
- **Readable** — plain text that looks clean even unrendered

## Basic Syntax

### Text Formatting

You can make text **bold**, *italic*, or even ***both***. You can also use \`inline code\` for technical terms.

### Lists

Ordered list:
1. First item
2. Second item
3. Third item

### Blockquotes

> "The secret of getting ahead is getting started." — Mark Twain

### Code Blocks

\`\`\`js
function greet(name) {
  return \`Hello, \${name}!\`;
}
\`\`\`

---

Ready to start writing? Markdown makes it easy and fun!
`,
  },
  {
    id: 2,
    title: "Why Every Developer Should Blog",
    date: "February 20, 2026",
    excerpt: "Writing about what you learn is one of the most underrated habits a developer can build...",
    content: `# Why Every Developer Should Blog

Writing about what you learn is one of the most underrated habits a developer can build. It doesn't matter if anyone reads it — the act of writing forces clarity.

## The Benefits

### 1. Solidify Your Knowledge

When you write an explanation for someone else, you quickly discover the gaps in your own understanding. Teaching is the best way to learn.

### 2. Build Your Portfolio

A blog full of technical posts is better than a resume for showing what you know. It's evidence, not just claims.

### 3. Help Others

That obscure bug you spent 6 hours debugging? Someone else will hit it next week. Your blog post could save them those 6 hours.

## Getting Started

Don't overthink it. Start with:

- A problem you solved this week
- Something you learned recently
- A tool you've been using

> "You don't need to be an expert to write. You just need to be one step ahead of someone else."

---

Start small. Start today.
`,
  },
  {
    id: 3,
    title: "Tips for Writing Clean Code",
    date: "February 14, 2026",
    excerpt: "Clean code is not about clever tricks. It's about writing code that your future self can understand...",
    content: `# Tips for Writing Clean Code

Clean code is not about clever tricks. It's about writing code that your future self — and your teammates — can understand without pain.

## Naming Matters

Give variables and functions names that explain their purpose.

\`\`\`js
// Bad
const d = new Date();

// Good
const today = new Date();
\`\`\`

## Keep Functions Small

A function should do **one thing**. If you need a comment to explain a section, that section probably wants to be its own function.

## Avoid Deep Nesting

Use early returns to flatten your logic.

\`\`\`js
// Flat & clean
function process(user) {
  if (!user || !user.active || !user.hasPermission) return;
  doWork(user);
}
\`\`\`

## Comment the Why, Not the What

Code tells you *what* is happening. Comments should tell you *why*.

---

Clean code is a habit. Build it one function at a time.
`,
  },
];

function App() {
  const [selectedPost, setSelectedPost] = useState(null);

  return (
    <div className="App">
      <aside className="Sidebar">
        <img src={meImage} alt="Profile" className="profile-img" />
        <h1 className="blog-name">My Blog</h1>
        <p className="blog-bio">Thoughts on code, writing, and building things.</p>
        <hr className="divider" />
        <nav className="post-list">
          {posts.map((post) => (
            <button
              key={post.id}
              className={`post-nav-item ${selectedPost?.id === post.id ? 'active' : ''}`}
              onClick={() => setSelectedPost(post)}
            >
              <span className="post-nav-title">{post.title}</span>
              <span className="post-nav-date">{post.date}</span>
            </button>
          ))}
        </nav>
      </aside>

      <main className="Content">
        {selectedPost ? (
          <>
            <button className="back-btn" onClick={() => setSelectedPost(null)}>← Back</button>
            <p className="post-date">{selectedPost.date}</p>
            <MarkdownText textData={selectedPost.content} />
          </>
        ) : (
          <div className="home-feed">
            <h2 className="feed-title">Latest Posts</h2>
            {posts.map((post) => (
              <div key={post.id} className="post-card" onClick={() => setSelectedPost(post)}>
                <h3 className="post-card-title">{post.title}</h3>
                <p className="post-card-date">{post.date}</p>
                <p className="post-card-excerpt">{post.excerpt}</p>
                <span className="read-more">Read more →</span>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
