import { motion } from 'framer-motion'
import { Zap, Lock, Shield, Settings, Eye, Download } from 'lucide-react'

const Features = () => {
    const features = [
        {
            icon: Zap,
            title: 'High-Performance Detection',
            description: 'Optimized regex pattern matching identifies PII in milliseconds, capable of handling lakhs of rows.',
        },
        {
            icon: Lock,
            title: 'Secure Stream Processing',
            description: 'Data is streamed to the backend in chunks, masked in memory, and never stored permanently.',
        },
        {
            icon: Shield,
            title: 'Indian PII Support',
            description: 'Specialized detection for Aadhaar, PAN, +91 phones, and other Indian data formats.',
        },
        {
            icon: Settings,
            title: 'Memory Efficient',
            description: 'Chunk-based architecture ensures stability even when processing massive CSV files.',
        },
        {
            icon: Eye,
            title: 'Live Preview',
            description: 'Toggle between original and masked views before exporting your data.',
        },
        {
            icon: Download,
            title: 'Compliance Ready',
            description: 'Aligns with data minimization principles for GDPR and DPDP regulations.',
        },
    ]

    return (
        <section id="features" className="section-spacing relative">
            <div className="container-narrow">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <span className="text-sm font-semibold text-teal-400 tracking-widest uppercase mb-5 block">
                        Features
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Everything You Need
                    </h2>
                    <p className="text-lg text-gray-400 max-w-[500px] mx-auto leading-relaxed">
                        Powerful tools to protect sensitive information with enterprise-grade security
                    </p>
                </motion.div>

                {/* Features grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {features.map((feature, index) => {
                        const FeatureIcon = feature.icon

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className="glass-card p-10 h-full">
                                    <div className="icon-box mb-7">
                                        <FeatureIcon className="w-5 h-5 text-teal-400" />
                                    </div>

                                    <h3 className="text-xl font-semibold text-white mb-4">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-400 leading-relaxed">
                                        {feature.description}
                                    </p>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default Features
