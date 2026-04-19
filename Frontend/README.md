# AI Chat Application - Frontend

A beautiful, modern React-based chat interface for your AI application.

## Features

- 🎨 Beautiful UI with Tailwind CSS
- 📱 Responsive design (mobile-friendly)
- 💬 Chat message bubble system
- ⌨️ Send messages with Enter key
- 📎 File attachment UI (placeholder)
- 🕐 Message timestamps
- 💫 Smooth animations and transitions

## Tech Stack

- **React** - UI framework
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **Hero Icons** - Icon library

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
Frontend/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── ChatHeader.jsx
│   │   ├── ChatInput.jsx
│   │   └── MessageBubble.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── README.md
```

## Customization

### Colors
The app uses a dark theme. You can customize colors in:
- `src/index.css` for Tailwind configuration
- Each component file for component-specific styling

### Backend Integration
Replace the mock `handleSendMessage` function in `src/App.jsx` with actual API calls:

```javascript
const handleSendMessage = async (content) => {
  // Add user message
  const userMessage = { id: Date.now(), sender: 'user', content, timestamp: new Date() }
  setMessages(prev => [...prev, userMessage])
  
  // Call your AI API
  try {
    const response = await fetch('YOUR_API_ENDPOINT', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: content })
    })
    const aiResponse = await response.json()
    
    // Add AI response
    const aiMessage = { id: Date.now() + 1, sender: 'ai', content: aiResponse.message, timestamp: new Date() }
    setMessages(prev => [...prev, aiMessage])
  } catch (error) {
    console.error('Error:', error)
  }
}
```

## Available Scripts

- `npm run dev` - Start development server at http://localhost:5173
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run linter

## License

MIT License - feel free to use and modify!

Happy chatting! 🎉
