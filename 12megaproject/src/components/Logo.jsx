import React from 'react'
import logo from '../assets/Blog.png'

function Logo({width = '100px'}) {
  return (
    <div style={{ width }}>
      <img src={logo} alt="Logo" style={{ width: '100%', height: 'auto' }} />
    </div>
  )
}

export default Logo