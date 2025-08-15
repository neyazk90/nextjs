import Link from 'next/link'
import React from 'react'

function page() {
  
  return (
    <>
        <h1>Chat with AI</h1>
        <Link href={`/chat/1`}>Chat Page 1</Link>
    </>
  )
}

export default page