function ChatHeader() {
  return (
    <header className="bg-gray-800 p-4 border-b border-gray-700 shadow-md">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <svg
            className="w-8 h-8 text-blue-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
            />
          </svg>
          <div>
            <h1 className="text-xl font-bold text-white">AI Chat</h1>
            <p className="text-sm text-gray-400">Your Intelligent Assistant</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-xs text-green-400 bg-green-900 px-2 py-1 rounded-full">
            Online
          </span>
        </div>
      </div>
    </header>
  )
}

export default ChatHeader
