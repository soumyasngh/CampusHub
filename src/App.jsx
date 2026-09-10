import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./Home"
import Resources from "./resources/Resources"
import Events from "./events/Events"
import Tasks from "./tasks/Tasks"
import Navbar from './components/Navbar'

const App = () => {
  return (
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/events" element={<Events />} />
        <Route path="/tasks" element={<Tasks />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App