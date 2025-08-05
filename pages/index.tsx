'use client'

import { useEffect } from 'react'

export default function Home() {
  const handleClick = () => {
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
  }
  useEffect(() => {
  }, [])

  return (
    <main className="flex min-h-screen items-center justify-center flex-col bg-gray-100 text-center">
      <div className="p-4 bg-white rounded shadow">
        <h1 className="text-xl font-bold">Web Child</h1>
        <p className="text-gray-600">Pesan akan dikirim ke parent via <code>postMessage</code></p>
      </div>
      <button className="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={handleClick}>Kirim Pesan</button>
    </main>
  )
}
