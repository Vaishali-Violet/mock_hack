import { motion } from 'framer-motion'

const Process = () => {
    const steps = [
        {
            number: '01',
            title: 'Upload Your File',
            description: 'Drag and drop your CSV or TXT file. Fully encrypted.',
        },
        {
            number: '02',
            title: 'Auto-Detection',
            description: 'AI scans for 50+ PII patterns instantly.',
        },
        {
            number: '03',
            title: 'Review & Mask',
            description: 'Preview and customize masking options.',
        },
        {
            number: '04',
            title: 'Download',
            description: 'Export sanitized file with audit report.',
        },
    ]

    return (
        <section id="process" className="section-spacing relative">
            <div className="container-narrow">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <span className="text-sm font-semibold text-teal-400 tracking-widest uppercase mb-5 block">
                        How It Works
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-white">
                        Simple 4-Step Process
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="glass-card p-8 text-center h-full">
                                <div className="text-6xl font-bold text-teal-500/15 mb-5">
                                    {step.number}
                                </div>
                                <h3 className="text-lg font-semibold text-white mb-3">
                                    {step.title}
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Process
