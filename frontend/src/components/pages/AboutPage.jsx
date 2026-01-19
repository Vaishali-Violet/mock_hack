import { motion } from 'framer-motion';
import { Shield, Lock, FileCheck, Zap, Eye, Database } from 'lucide-react';
import Header from '../layout/Header';
import Footer from '../layout/Footer';
import { Card } from '../ui/Card';

export default function AboutPage() {
    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Header />

            <main className="flex-1 py-16">
                <div className="max-w-[100rem] mx-auto px-6 lg:px-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-16"
                    >
                        <h1 className="font-heading text-5xl lg:text-6xl font-black text-primary-foreground uppercase mb-6">
                            About DataVeil
                        </h1>
                        <p className="font-paragraph text-lg text-primary-foreground/80 max-w-3xl">
                            Advanced PII detection and de-identification platform built for organizations requiring automated privacy protection
                        </p>
                    </motion.div>

                    {/* Mission Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="mb-16"
                    >
                        <Card className="bg-secondary border-0 p-12">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                                <div>
                                    <h2 className="font-heading text-4xl font-black text-primary-foreground uppercase mb-6">
                                        Our Mission
                                    </h2>
                                    <p className="font-paragraph text-base text-primary-foreground/80 leading-relaxed mb-6">
                                        DataVeil was developed to address the critical need for automated detection and protection of sensitive personal information in organizational data workflows.
                                    </p>
                                    <p className="font-paragraph text-base text-primary-foreground/80 leading-relaxed">
                                        We provide a robust, privacy-first solution that processes data securely, ensuring complete confidentiality while delivering accurate detection and masking of Aadhaar numbers, PAN cards, credit card information, phone numbers, and email addresses.
                                    </p>
                                </div>
                                <div className="bg-primary p-8 rounded-lg">
                                    <div className="space-y-6">
                                        <div className="flex items-start gap-4">
                                            <Shield className="w-8 h-8 text-accentmintgreen flex-shrink-0 mt-1" />
                                            <div>
                                                <h3 className="font-heading text-lg font-bold text-primary-foreground uppercase mb-2">
                                                    Privacy First
                                                </h3>
                                                <p className="font-paragraph text-sm text-primary-foreground/70">
                                                    Secure backend processing with encryption
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-4">
                                            <Zap className="w-8 h-8 text-accentmintgreen flex-shrink-0 mt-1" />
                                            <div>
                                                <h3 className="font-heading text-lg font-bold text-primary-foreground uppercase mb-2">
                                                    Fast Processing
                                                </h3>
                                                <p className="font-paragraph text-sm text-primary-foreground/70">
                                                    Parallel chunk processing for large files
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-4">
                                            <Eye className="w-8 h-8 text-accentmintgreen flex-shrink-0 mt-1" />
                                            <div>
                                                <h3 className="font-heading text-lg font-bold text-primary-foreground uppercase mb-2">
                                                    Transparent Results
                                                </h3>
                                                <p className="font-paragraph text-sm text-primary-foreground/70">
                                                    Detailed reports and analytics
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </motion.div>

                    {/* Technology Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="mb-16"
                    >
                        <h2 className="font-heading text-4xl font-black text-primary-foreground uppercase mb-8 text-center">
                            Technology Stack
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <Card className="bg-primary border-0 p-8">
                                <Database className="w-12 h-12 text-accentmintgreen mb-6" />
                                <h3 className="font-heading text-2xl font-bold text-primary-foreground uppercase mb-4">
                                    Pattern Recognition
                                </h3>
                                <p className="font-paragraph text-sm text-primary-foreground/80 leading-relaxed">
                                    Advanced regex patterns for accurate detection of Aadhaar, PAN, credit cards, phone numbers, and email addresses with validation algorithms.
                                </p>
                            </Card>

                            <Card className="bg-secondary border-0 p-8">
                                <Lock className="w-12 h-12 text-accentmintgreen mb-6" />
                                <h3 className="font-heading text-2xl font-bold text-primary-foreground uppercase mb-4">
                                    Secure Masking
                                </h3>
                                <p className="font-paragraph text-sm text-primary-foreground/80 leading-relaxed">
                                    Intelligent data masking that preserves data structure while protecting sensitive information through strategic redaction.
                                </p>
                            </Card>

                            <Card className="bg-primary border-0 p-8">
                                <FileCheck className="w-12 h-12 text-accentmintgreen mb-6" />
                                <h3 className="font-heading text-2xl font-bold text-primary-foreground uppercase mb-4">
                                    File Processing
                                </h3>
                                <p className="font-paragraph text-sm text-primary-foreground/80 leading-relaxed">
                                    Support for CSV and text files with efficient streaming and parallel processing for large datasets using Python + FastAPI backend.
                                </p>
                            </Card>
                        </div>
                    </motion.div>

                    {/* Detection Types */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="mb-16"
                    >
                        <h2 className="font-heading text-4xl font-black text-primary-foreground uppercase mb-8 text-center">
                            Detection Capabilities
                        </h2>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <Card className="bg-secondary border-0 p-8">
                                <h3 className="font-heading text-2xl font-bold text-primary-foreground uppercase mb-6">
                                    Aadhaar Numbers
                                </h3>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-3">
                                        <div className="w-2 h-2 bg-accentmintgreen rounded-full mt-2 flex-shrink-0" />
                                        <p className="font-paragraph text-sm text-primary-foreground/80">
                                            Detects 12-digit Aadhaar numbers with or without spaces
                                        </p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="w-2 h-2 bg-accentmintgreen rounded-full mt-2 flex-shrink-0" />
                                        <p className="font-paragraph text-sm text-primary-foreground/80">
                                            Masks to XXXX-XXXX-XXXX format for security
                                        </p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="w-2 h-2 bg-accentmintgreen rounded-full mt-2 flex-shrink-0" />
                                        <p className="font-paragraph text-sm text-primary-foreground/80">
                                            Handles multiple formats and spacing variations
                                        </p>
                                    </div>
                                </div>
                            </Card>

                            <Card className="bg-primary border-0 p-8">
                                <h3 className="font-heading text-2xl font-bold text-primary-foreground uppercase mb-6">
                                    PAN Numbers
                                </h3>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-3">
                                        <div className="w-2 h-2 bg-accentmintgreen rounded-full mt-2 flex-shrink-0" />
                                        <p className="font-paragraph text-sm text-primary-foreground/80">
                                            Identifies standard PAN format (5 letters, 4 digits, 1 letter)
                                        </p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="w-2 h-2 bg-accentmintgreen rounded-full mt-2 flex-shrink-0" />
                                        <p className="font-paragraph text-sm text-primary-foreground/80">
                                            Masks to XXXXX0000X format for compliance
                                        </p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="w-2 h-2 bg-accentmintgreen rounded-full mt-2 flex-shrink-0" />
                                        <p className="font-paragraph text-sm text-primary-foreground/80">
                                            Validates uppercase letter patterns
                                        </p>
                                    </div>
                                </div>
                            </Card>

                            <Card className="bg-primary border-0 p-8">
                                <h3 className="font-heading text-2xl font-bold text-primary-foreground uppercase mb-6">
                                    Credit Cards
                                </h3>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-3">
                                        <div className="w-2 h-2 bg-accentmintgreen rounded-full mt-2 flex-shrink-0" />
                                        <p className="font-paragraph text-sm text-primary-foreground/80">
                                            Detects 16 digit card numbers with various separators
                                        </p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="w-2 h-2 bg-accentmintgreen rounded-full mt-2 flex-shrink-0" />
                                        <p className="font-paragraph text-sm text-primary-foreground/80">
                                            Masks all digits for complete security
                                        </p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="w-2 h-2 bg-accentmintgreen rounded-full mt-2 flex-shrink-0" />
                                        <p className="font-paragraph text-sm text-primary-foreground/80">
                                            Supports spaces and hyphens as separators
                                        </p>
                                    </div>
                                </div>
                            </Card>

                            <Card className="bg-secondary border-0 p-8">
                                <h3 className="font-heading text-2xl font-bold text-primary-foreground uppercase mb-6">
                                    Email & Phone
                                </h3>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-3">
                                        <div className="w-2 h-2 bg-accentmintgreen rounded-full mt-2 flex-shrink-0" />
                                        <p className="font-paragraph text-sm text-primary-foreground/80">
                                            Identifies valid email address patterns
                                        </p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="w-2 h-2 bg-accentmintgreen rounded-full mt-2 flex-shrink-0" />
                                        <p className="font-paragraph text-sm text-primary-foreground/80">
                                            Detects Indian phone numbers (starting with 6-9)
                                        </p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="w-2 h-2 bg-accentmintgreen rounded-full mt-2 flex-shrink-0" />
                                        <p className="font-paragraph text-sm text-primary-foreground/80">
                                            Masks to standard placeholder formats
                                        </p>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </motion.div>

                    {/* Use Cases */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                    >
                        <Card className="bg-secondary border-0 p-12">
                            <h2 className="font-heading text-4xl font-black text-primary-foreground uppercase mb-8 text-center">
                                Use Cases
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                <div className="text-center">
                                    <div className="w-16 h-16 bg-accentmintgreen/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Shield className="w-8 h-8 text-accentmintgreen" />
                                    </div>
                                    <h3 className="font-heading text-lg font-bold text-primary-foreground uppercase mb-3">
                                        Data Compliance
                                    </h3>
                                    <p className="font-paragraph text-sm text-primary-foreground/70">
                                        Ensure GDPR and data protection compliance by automatically masking PII
                                    </p>
                                </div>

                                <div className="text-center">
                                    <div className="w-16 h-16 bg-accentmintgreen/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Database className="w-8 h-8 text-accentmintgreen" />
                                    </div>
                                    <h3 className="font-heading text-lg font-bold text-primary-foreground uppercase mb-3">
                                        Data Migration
                                    </h3>
                                    <p className="font-paragraph text-sm text-primary-foreground/70">
                                        Sanitize datasets before transferring to development or testing environments
                                    </p>
                                </div>

                                <div className="text-center">
                                    <div className="w-16 h-16 bg-accentmintgreen/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <FileCheck className="w-8 h-8 text-accentmintgreen" />
                                    </div>
                                    <h3 className="font-heading text-lg font-bold text-primary-foreground uppercase mb-3">
                                        Audit Preparation
                                    </h3>
                                    <p className="font-paragraph text-sm text-primary-foreground/70">
                                        Prepare files for external audits by removing sensitive information
                                    </p>
                                </div>
                            </div>
                        </Card>
                    </motion.div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
