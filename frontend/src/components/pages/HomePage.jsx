import Header from '../layout/Header'
import Footer from '../layout/Footer'
import Hero from '../home/Hero'
import Features from '../home/Features'
import Process from '../home/Process'
import CTA from '../home/CTA'

export default function HomePage() {
    return (
        <div className="min-h-screen">
            <Header />
            <Hero />
            <Features />
            <Process />
            <CTA />
            <Footer />
        </div>
    )
}
