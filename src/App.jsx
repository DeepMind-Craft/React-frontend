import React from 'react'
import Navbar from './components/navbar/navbar'
import Hero from './components/hero/hero'
import Trendingacademy from './components/TrendingAcademy/TrendingAcademy'
import Trustedsection from './components/trustedsection/TrustedSection'
import Dailychallenge from './components/dailychalenges/dailychalenges'
import Learningarsenal from './components/learningarsenal/learningarsenal'
import Chalenges from  './components/chalenges/chalenges'
import Xp from './components/xp/xp'
import Footer from './components/footer/footer'
const App = () => {
  return (
    <div className='bg-black text-white h-screen'>
      <Navbar />
      <Hero />  
      <Trendingacademy />
      <Trustedsection />
      <Dailychallenge />
      <Chalenges />
      <Learningarsenal/>
      <Xp />
     <Footer />

    
    </div>
  )
}

export default App

