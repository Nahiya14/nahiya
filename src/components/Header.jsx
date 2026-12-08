import React from 'react'

const Header = () => {
  return (
    <div>
      <div className="bg-black p-2 flex justify-between rounded-2xl">
        <div className="p-3 text-white">
        <h1 className="text-2xl font-bold">User Hub</h1>
        <p>User Management</p>
        </div>
        <div className="m-10">
        <button className="rounded-2xl p-2 border-2 text-white">Login</button>
        </div>
      </div>
    </div>
  )
}

export default Header
