import React from 'react'
import Nav from './components/Nav'
import Get from './components/Get'
import Best from './components/Best'
import Switch from './components/Switch'
import Plans from './components/Plans'
import Logos from './components/Logos'
import AcHub from './components/AcHub'
import Ready from './components/Ready'
import Footer from './components/Footer'


const App = () => {
  return (
    <div>
      <Nav/>
      <Get/>
      <Best/>
      <Switch/>
      <Plans/>
      <Logos/>
      <AcHub/>
      <Ready/>
      <Footer/>
    </div>
  )
}

export default App