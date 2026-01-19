import { motion } from 'framer-motion'
import { Shield } from 'lucide-react'
import { Link } from 'react-router-dom'

const CTA = () => {
    return (
        <section className="section-spacing relative">
            <div className="container-narrow text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="glass-card p-14 md:p-20 glow-teal"
                >
                    <Shield className="w-16 h-16 text-teal-400 mx-auto mb-10" />

                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                        Ready to Protect Your Data?
                    </h2>

                    <p className="text-lg text-gray-400 max-w-[480px] mx-auto mb-12 leading-relaxed">
                        Start masking sensitive information in your files today.
                        No signup required.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-5 justify-center">
                        <Link to="/upload">
                            <button className="cta-primary">
                                <Shield className="w-5 h-5" />
                                Start Free Analysis
                            </button>
                        </Link>

                        <Link to="/about">
                            <button className="cta-outline">
                                Learn More
                            </button>
                        </Link>
                    </div>

                    <p className="text-sm text-gray-500 mt-10 tracking-wide">
                        No credit card • GDPR compliant • 256-bit encryption
                    </p>
                </motion.div>
            </div>
        </section>
    )
}

export default CTA
