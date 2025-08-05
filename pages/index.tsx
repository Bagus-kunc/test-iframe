'use client'

import { useEffect } from 'react'

export default function Home() {
  useEffect(() => {
    window.parent.postMessage(
      {
        type: 'user-update',
        payload: {
          email: 'example@gmail.com',
          name: 'Example User',
        }
      },
      'http://localhost:3001'
    )
  }, [])

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 text-center">
      <div className="p-4 bg-white rounded shadow">
        <h1 className="text-xl font-bold">Web Child</h1>
        <p className="text-gray-600">Pesan akan dikirim ke parent via <code>postMessage</code></p>
      </div>
    </main>
  )
}
