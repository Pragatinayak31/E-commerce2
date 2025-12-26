import React, { useState } from 'react'
import Login from '../Component/Login'
import Register from '../Component/Register'

const AuthLayout = () => {

    const [toggle, setToggle] = useState(false)
  return (
    <div>
        {toggle ? <Register setToggle={setToggle}/> : <Login setToggle={setToggle}/>}
    </div>
  )
}

export default AuthLayout 