

import React from 'react'
import Hero from '../components/home/Hero'
import AboutSection from '../components/home/AboutSection'
import ServicesPreview from '../components/home/ServicesPreview'
import TechnologiesSection from '../components/home/TechnologiesSection'
import Testimonials from '../components/home/Testimonials'
import Footer from '../components/common/Footer'

const Home = () => {
  return (
    <div>
<Hero/>
        <AboutSection/>
        <ServicesPreview/>
        <TechnologiesSection/>
        <Testimonials/>
        <Footer/>
    </div>
  )
}

export default Home