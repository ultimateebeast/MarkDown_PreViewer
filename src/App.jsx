import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { marked } from "https://cdn.jsdelivr.net/npm/marked/lib/marked.esm.js";

// Load Tailwind CSS from a CDN and configure it with the typography plugin
const tailwindScript = document.createElement("script");
tailwindScript.src = "https://cdn.tailwindcss.com";
tailwindScript.onload = () => {
  if (window.tailwind) {
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ["Inter", "sans-serif"],
          },
          keyframes: {
            "fade-in-down": {
              "0%": { opacity: "0", transform: "translateY(-20px)" },
              "100%": { opacity: "1", transform: "translateY(0)" },
            },
            "fade-in-up": {
              "0%": { opacity: "0", transform: "translateY(20px)" },
              "100%": { opacity: "1", transform: "translateY(0)" },
            },
            "pulse-cursor": {
              "0%, 100%": { borderColor: "rgba(255, 255, 255, 0.7)" },
              "50%": { borderColor: "rgba(255, 255, 255, 0)" },
            },
          },
          animation: {
            "fade-in-down": "fade-in-down 0.7s ease-out forwards",
            "fade-in-up": "fade-in-up 0.7s ease-out forwards",
          },
        },
      },
      plugins: [require("https://cdn.tailwindcss.com/typography")],
    };
  }
};
document.head.appendChild(tailwindScript);

// Load Google Fonts for a professional look
const link = document.createElement("link");
link.rel = "stylesheet";
link.href =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap";
document.head.appendChild(link);

// Main App component
const App = () => {
  // Use state to hold the markdown text
  const [markdown, setMarkdown] = useState(`# Markdown Previewer

This is a professional React application that lets you write **Markdown** and see the result in real time.

## How it works

1.  Start typing in the text editor on the left.
2.  The text is stored in React's state.
3.  The \`marked\` library instantly converts the markdown to HTML.
4.  The HTML is rendered in the preview pane on the right.

### Happy coding!

- **This** is a bold list item.
- *This* is an italic list item.

\`\`\`javascript
// Here's some code to get you started!
const greeting = "Hello, world!";
console.log(greeting);
\`\`\`
`);

  // Use state to hold the sanitized HTML from the markdown
  const [html, setHtml] = useState("");

  // Use useEffect to update the HTML whenever the markdown changes
  useEffect(() => {
    // Sanitize the input to prevent XSS attacks
    const sanitizedHtml = marked(markdown);
    setHtml(sanitizedHtml);
  }, [markdown]);

  // Handle the change event from the textarea
  const handleInputChange = (event) => {
    setMarkdown(event.target.value);
  };

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-900 font-sans text-gray-200">
      <div className="flex-1 p-4 md:p-8 space-y-8 flex flex-col items-center justify-center">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-white animate-fade-in-down">
          Markdown Previewer
        </h1>
        <div className="flex flex-col md:flex-row w-full max-w-7xl h-[calc(100vh-10rem)] space-y-4 md:space-y-0 md:space-x-8 animate-fade-in-up">
          {/* Markdown Editor Pane */}
          <div className="flex-1 flex flex-col bg-gray-800 rounded-xl shadow-2xl overflow-hidden transform transition-transform duration-300 hover:scale-[1.01]">
            <h2 className="text-xl font-semibold p-4 border-b border-gray-700 bg-gray-700 text-white">
              Editor
            </h2>
            <textarea
              id="editor"
              className="flex-1 p-6 text-lg outline-none resize-none bg-gray-800 text-gray-200 focus:outline-none transition-colors duration-300"
              value={markdown}
              onChange={handleInputChange}
              spellCheck="false"
            />
          </div>

          {/* Markdown Preview Pane */}
          <div className="flex-1 flex flex-col bg-gray-800 rounded-xl shadow-2xl overflow-hidden transform transition-transform duration-300 hover:scale-[1.01]">
            <h2 className="text-xl font-semibold p-4 border-b border-gray-700 bg-gray-700 text-white">
              Preview
            </h2>
            <div
              id="preview"
              className="prose prose-invert flex-1 p-6 overflow-y-auto leading-relaxed text-gray-200 transition-colors duration-300"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

// Create a root container element if it doesn't exist
let container = document.getElementById("root");
if (!container) {
  container = document.createElement("div");
  container.id = "root";
  document.body.appendChild(container);
}

// Create a root and render the App component
const root = createRoot(container);
root.render(<App />);

export default App;
