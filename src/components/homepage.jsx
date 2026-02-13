import React from 'react'
import Header from './Header'

const Homepage = () => {
  return (
    <div>
      {/* Use the shared Header component instead of an inline header */}
      <Header />

      <main>
        hello world
      </main>
    </div>
  )
}

export default Homepage;