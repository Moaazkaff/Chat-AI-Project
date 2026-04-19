import { useState } from 'react'
import { PaperClipIcon, SendIcon, XMarkIcon } from '@heroicons/react/24/outline'

function ChatInput({ onSendMessage }) {
  const [message, setMessage] = useState('')
  const [attachment, setAttachment] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (message.trim()) {
      onSendMessage(message)
      setMessage('')
    }
  }

  const handleAttachment = () => {
    // Add attachment functionality here
    setAttachment('📎 Attachment selected')
  }

  return (
    <div className="bg-gray-800 p-4 border-t border-gray-700">
      <form onSubmit={handleSubmit} className="flex items-center space-x-2">
        {/* Attachment button */}
        <button
          type="button"
          onClick={handleAttachment}
          className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
          title="Attach file"
        >
          <PaperClipIcon className="w-5 h-5" />
        </button>

        {/* Message input */}
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 bg-gray-900 text-white placeholder-gray-500 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />

        {/* Clear button */}
        {message && (
          <button
            type="button"
            onClick={() => setMessage('')}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
            title="Clear message"
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
        )}

        {/* Send button */}
        <button
          type="submit"
          disabled={!message.trim()}
          className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
          title="Send message"
        >
          <SendIcon className="w-5 h-5" />
        </button>
      </form>

      {/* Attachment preview */}
      {attachment && (
        <div className="mt-2 text-sm text-gray-400 bg-gray-900 p-2 rounded-lg inline-flex items-center space-x-2">
          <span>{attachment}</span>
          <button
            type="button"
            onClick={() => setAttachment(null)}
            className="text-gray-500 hover:text-white"
          >
            ×
          </button>
        </div>
      )}
    </div>
  )
}

export default ChatInput
