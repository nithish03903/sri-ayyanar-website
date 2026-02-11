import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Services from '@/components/sections/Services'
import Stats from '@/components/sections/Stats'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import QuickOrder from '@/components/sections/QuickOrder'
import Testimonials from '@/components/sections/Testimonials'
import Blog from '@/components/sections/Blog'

export default function Home() {
    return (
        <>
            <Hero />
            <About />
            <Stats />
            <Services />
            <WhyChooseUs />
            <QuickOrder />
            <Testimonials />
            <Blog />
        </>
    )
}
