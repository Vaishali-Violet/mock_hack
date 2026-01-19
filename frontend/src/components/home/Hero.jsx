import { motion } from 'framer-motion'
import { Lock, Shield, Zap, Eye, ArrowRight, ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background with glow */}
            <div className="absolute inset-0">
                <div className="absolute inset-0 bg-gradient-to-b from-[#0f1c1c] via-[#0b1414] to-[#091010]" />

                {/* Central glow */}
                <div
                    className="glow-spot animate-glow"
                    style={{
                        width: '800px',
                        height: '800px',
                        background: 'radial-gradient(circle, rgba(45, 212, 191, 0.12) 0%, transparent 60%)',
                        top: '5%',
                        left: '50%',
                        transform: 'translateX(-50%)',
                    }}
                />
            </div>

            <div className="relative z-10 container-narrow py-40 text-center">
                {/* Trust badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-12"
                >
                    <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-teal-500/15 bg-teal-500/5">
                        <Lock className="w-4 h-4 text-teal-400" />
                        <span className="text-sm font-medium text-gray-300 tracking-wide">
                            100% Secure Processing
                        </span>
                    </div>
                </motion.div>

                {/* Main headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="text-[3.5rem] sm:text-[4.5rem] md:text-[5.5rem] lg:text-[6.5rem] font-extrabold tracking-tight mb-10 leading-[1.05]"
                >
                    <span className="text-white block">Protect Your</span>
                    <span className="gradient-text block">Sensitive Data</span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-lg sm:text-xl text-gray-400 max-w-[600px] mx-auto mb-14 leading-relaxed font-light"
                >
                    Instantly detect and mask personal information in CSV files.
                    Emails, phone numbers, Aadhaar, PAN—all anonymized in seconds.
                </motion.p>

                {/* CTA Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="mb-20"
                >
                    <Link to="/upload">
                        <button className="cta-primary group">
                            <Shield className="w-5 h-5" />
                            Get Started — It's Free
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </Link>
                </motion.div>

                {/* Feature badges */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex flex-wrap justify-center gap-4 mb-20"
                >
                    {[
                        { icon: Zap, label: 'Instant Detection' },
                        { icon: Lock, label: 'Privacy First' },
                        { icon: Eye, label: 'Preview Before Export' },
                    ].map((feature, idx) => (
                        <div key={idx} className="feature-badge">
                            <feature.icon className="w-4 h-4 text-teal-400" />
                            <span className="text-sm font-medium text-teal-400">{feature.label}</span>
                        </div>
                    ))}
                </motion.div>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                >
                    <ChevronDown className="w-6 h-6 text-gray-600 mx-auto animate-bounce" />
                </motion.div>
            </div>
        </section>
    )
}

export default Hero
