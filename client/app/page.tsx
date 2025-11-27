'use client'

import { useEffect, useRef, useState } from 'react'
import { io, Socket } from 'socket.io-client'

export default function Home() {
  const [text, setText] = useState('')
  const socketRef = useRef<Socket | null>(null)
  const editorRef = useRef<HTMLTextAreaElement | null>(null)
  const isLocalChangeRef = useRef(false)

  useEffect(() => {
    // Connect to server
    socketRef.current = io('http://localhost:4000')

    const socket = socketRef.current

    // Listen for editor changes from other clients
    socket.on('editor:change', (data: { text: string }) => {
      isLocalChangeRef.current = true
      setText(data.text)
      if (editorRef.current) {
        editorRef.current.value = data.text
      }
    })

    return () => {
      socket.disconnect()
    }
  }, [])

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value
    setText(newText)
    
    if (!isLocalChangeRef.current && socketRef.current) {
      socketRef.current.emit('editor:change', { text: newText })
    }
    
    isLocalChangeRef.current = false
  }

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Collaborative Editor</h1>
        <div className="border rounded-lg p-4 shadow-lg">
          <textarea
            ref={editorRef}
            className="w-full h-96 p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
            value={text}
            onChange={handleTextChange}
            placeholder="Start typing here... Changes will be synced in real-time with other users."
          />
        </div>
      </div>
    </main>
  )
}
