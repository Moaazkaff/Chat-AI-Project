function MessageBubble({ message }) {
  const isUser = message.sender === 'user'

  return (
    <div
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}
    >
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 ${
          isUser
            ? 'bg-blue-600 rounded-br-none'
            : 'bg-gray-700 rounded-bl-none'
        }`}
      >
        {message.content && (
          <p className={`${isUser ? 'text-white' : 'text-gray-100'}`}>
            {message.content}
          </p>
        )}
        <p
          className={`text-xs mt-1 ${isUser ? 'text-blue-200' : 'text-gray-400'}`}
        >
          {message.timestamp.toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </p>
      </div>
    </div>
  )
}

export default MessageBubble
