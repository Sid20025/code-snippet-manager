# CodeVault - Code Snippet Manager

A modern, dark-themed code snippet manager with AI-powered tools to explain, improve, and convert code. Built for developers who want to organize and reuse their code efficiently.

![App Screenshot](screenshot.png)

## Live Demo


## Features
- 📝 Save, organize, and manage code snippets with titles and descriptions
- 📁 Folder-based organization to group related snippets
- 🏷️ Tag system for easy categorization and filtering
- 🔍 Advanced search — search by snippet name, tags, or code content
- 🌐 Support for 18+ programming languages
- 🤖 AI-powered tools:
  - **Explain Code** — Get a detailed explanation of any snippet
  - **Improve Code** — Let AI optimize and improve your code
  - **Convert Code** — Convert snippets between programming languages
- 📋 One-click copy to clipboard
- 🌙 Full dark mode UI
- 💾 Persistent data storage using localStorage
- 📅 Sort snippets by created or last updated date

## Tech Stack
- **Frontend:** React, Hooks (useState, useEffect)
- **Styling:** Tailwind CSS (Dark Mode)
- **Icons:** Lucide React
- **AI:** Claude API (Anthropic)
- **Storage:** localStorage

## How It Works
- **Add Snippets:** Click "New Snippet" to save a piece of code with a title, language, folder, and tags
- **Organize with Folders:** Create custom folders to group related snippets together
- **Filter & Search:** Use the sidebar to filter by folder, tag, or language. The search bar searches across titles, tags, and actual code content
- **AI Tools:** Open any snippet and use the AI tools to get an explanation, improve the code, or convert it to another language
- **Copy Code:** Click the copy button on any snippet to instantly copy the code to your clipboard
- **Sort:** Sort your snippets by creation date or last updated date

## Installation

```bash
# Clone the repository
git clone [your-repo-url]

# Go into the project folder
cd [your-app-name]

# Install dependencies
npm install

# Start the app
npm start
```

The app will open in your browser at http://localhost:3000

## What I Learned
- Building a complex dark-themed UI with Tailwind CSS
- Managing multiple related state variables with React Hooks
- Implementing advanced search and filtering logic across multiple fields
- Integrating the Claude AI API for code explanation, improvement, and conversion
- Working with code snippets — parsing, cleaning, and displaying formatted code
- Organizing components into reusable, modular pieces (modals, cards, forms)
- Git and GitHub workflow for version control and collaboration

## Future Improvements
- [ ] Backend API with Node.js and Express
- [ ] User authentication and login system
- [ ] Syntax highlighting with line numbers (using Prism.js or highlight.js)
- [ ] Drag and drop reordering of snippets
- [ ] Import and export snippets as JSON or ZIP
- [ ] Snippet versioning — see edit history
- [ ] Real-time collaboration with other developers
- [ ] Browser extension to save code snippets directly from any website
- [ ] Keyboard shortcuts for quick actions

## Author
Siddharth Aggarwal
- GitHub: https://github.com/Sid20025
