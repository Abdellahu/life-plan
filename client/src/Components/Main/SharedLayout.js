import React from 'react'
import Header from './Header'
import Footer from './Footer'
import { Outlet } from 'react-router'

function SharedLayout() {
  return (
    <>
      <Outlet />
      <Footer />
    </>
  )
}

export default SharedLayout