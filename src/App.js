import React from 'react'
import { useRoutes } from 'react-router-dom'
import routes from './routes';
import Navbar from './Modules/Navbar/Navbar';
import Footer from './Modules/Footer/Footer';


function App() {
  let router = useRoutes(routes)
  return (
    <>
      <Navbar />
      {router}
      <Footer />
    </>
  )
}

export default App