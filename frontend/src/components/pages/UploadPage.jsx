import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Upload, FileText, Shield, Lock,
    CheckCircle, Trash, Zap, Loader2, Sparkles, Phone, CreditCard, User, MapPin, Mail, X
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import Header from '../layout/Header'
import Footer from '../layout/Footer'
import Switch from '../ui/Switch'
import { maskCsv, analyzeCsv, maskSplit } from '../../services/api'

// Validation Schema
const fileSchema = z.object({
    file: z
        .instanceof(File)
        .refine((file) => file.size <= 1024 * 1024 * 1024, 'File size must be less than 1GB')
        .refine(
            (file) => {
                const validExtensions = ['.csv', '.txt']
                const ext = file.name.substring(file.name.lastIndexOf('.')).toLowerCase()
                return validExtensions.includes(ext)
            },
            'Only CSV and TXT files are supported'
        ),
})

const detectionTypes = [
    { icon: Shield, label: "Aadhaar Number", enabled: true },
    { icon: Mail, label: "Email ID", enabled: true },
    { icon: FileText, label: "PAN Number", enabled: true },
    { icon: CreditCard, label: "Credit Card Number", enabled: true },
    { icon: Phone, label: "Phone", enabled: true },
];

const securityFeatures = [
    { icon: Lock, label: "256-bit AES Encryption" },
    { icon: FileText, label: "Auto-delete after processing" },
    { icon: Shield, label: "GDPR & HIPAA Compliant" },
];

export default function UploadPage() {
    const navigate = useNavigate()
    const [file, setFile] = useState(null)
    const [dragActive, setDragActive] = useState(false)
    const [processing, setProcessing] = useState(false)
    const [analysisResult, setAnalysisResult] = useState(null)
    const [chunkSize, setChunkSize] = useState(10000)
    const [detections, setDetections] = useState(
        detectionTypes.map((d) => ({ ...d, enabled: true }))
    );

    // Form hooks
    const { formState: { errors }, setError, clearErrors } = useForm({
        resolver: zodResolver(fileSchema),
    })

    // Drag & Drop Handlers
    const handleDrag = useCallback((e) => {
        e.preventDefault()
        e.stopPropagation()
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true)
        } else if (e.type === 'dragleave') {
            setDragActive(false)
        }
    }, [])

    const handleDrop = useCallback((e) => {
        e.preventDefault()
        e.stopPropagation()
        setDragActive(false)
        clearErrors()
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            validateAndSetFile(e.dataTransfer.files[0])
        }
    }, [clearErrors])

    const handleFileChange = (e) => {
        clearErrors()
        if (e.target.files && e.target.files[0]) {
            validateAndSetFile(e.target.files[0])
        }
    }

    const validateAndSetFile = async (selectedFile) => {
        const result = fileSchema.safeParse({ file: selectedFile })
        if (!result.success) {
            setError('file', { message: result.error.errors[0].message })
            setFile(null)
            toast.error(result.error.errors[0].message)
            return
        }
        setFile(selectedFile)

        // Analyze file immediately
        try {
            toast.info('Analyzing file structure...')
            const analysis = await analyzeCsv(selectedFile)
            setAnalysisResult(analysis)
            toast.success(`Analysis complete: ${analysis.rowCount} rows detected`)
        } catch (error) {
            console.error('Analysis failed', error)
            // Fallback to normal upload if analysis fails
        }
    }

    const handleSubmit = async () => {
        if (!file) {
            toast.error('Please select a file to upload')
            return
        }
        setProcessing(true)
        try {
            await new Promise(r => setTimeout(r, 1000))

            let result;

            // Check if we should use split processing
            if (analysisResult && analysisResult.rowCount > 100) {
                // Split processing
                const response = await maskSplit(analysisResult.fileId, chunkSize, file.name)
                result = {
                    mode: 'split',
                    files: response.files,
                    mergedFile: response.mergedFile,
                    totalChunks: response.totalChunks,
                    analysisSkipped: response.analysisSkipped,
                    detections: response.detections || [],
                    fileSize: response.fileSize,
                    originalName: file.name
                }
            } else {
                // Standard processing
                result = await maskCsv(file)
            }

            sessionStorage.setItem('detectionResults', JSON.stringify({
                ...result,
                uploadDate: new Date().toISOString()
            }))

            toast.success('Processing complete!')
            navigate('/results')
        } catch (err) {
            console.error('Upload error:', err)
            toast.error('Processing failed. Please try again.')
        } finally {
            setProcessing(false)
        }
    }

    const toggleDetection = (index) => {
        setDetections((prev) =>
            prev.map((d, i) => (i === index ? { ...d, enabled: !d.enabled } : d))
        );
    };

    const removeFile = (e) => {
        e.stopPropagation();
        setFile(null);
        setAnalysisResult(null);
    };

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Header />

            <main className="flex-1 pt-32 pb-24 relative z-10 px-6">
                <div className="container-narrow">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="space-y-8"
                    >
                        {/* 1. Upload Section Card */}
                        <div className="glass-card p-10">
                            <div className="text-center mb-8">
                                <h2 className="font-heading text-2xl font-bold text-white mb-2">Upload File</h2>
                                <p className="font-paragraph text-gray-400">Drag and drop your CSV or TXT file to begin PII masking</p>
                            </div>

                            <div
                                className={`upload-zone text-center relative ${dragActive ? "border-primary bg-primary/5" : ""}`}
                                onDragEnter={handleDrag}
                                onDragLeave={handleDrag}
                                onDragOver={handleDrag}
                                onDrop={handleDrop}
                                onClick={() => !file && document.getElementById('file-upload')?.click()}
                            >
                                <input
                                    type="file"
                                    id="file-upload"
                                    className="hidden"
                                    accept=".csv,.txt"
                                    onChange={handleFileChange}
                                />

                                <AnimatePresence mode='wait'>
                                    {file ? (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            className="py-4"
                                        >
                                            <div className="mx-auto mb-4 icon-box">
                                                <FileText className="w-5 h-5 text-primary" />
                                            </div>
                                            <h3 className="font-heading text-xl font-bold text-white mb-2">{file.name}</h3>
                                            <p className="font-paragraph text-muted-foreground mb-4">
                                                {(file.size / 1024).toFixed(2)} KB • {analysisResult?.rowCount || '...'} Rows
                                            </p>

                                            {analysisResult && analysisResult.rowCount > 100 && (
                                                <div className="mb-6 p-4 rounded-xl bg-orange-500/10 border border-orange-500/20 max-w-sm mx-auto">
                                                    <div className="flex items-center justify-center gap-2 text-orange-400 mb-3">
                                                        <Loader2 className="w-4 h-4" />
                                                        <span className="text-sm font-bold uppercase tracking-wide">Large File Detected</span>
                                                    </div>
                                                    <label className="block text-sm text-gray-400 mb-2">Chunk Size (Rows per file):</label>
                                                    <input
                                                        type="number"
                                                        value={chunkSize}
                                                        onChange={(e) => setChunkSize(Number(e.target.value))}
                                                        className="bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white w-24 text-center focus:border-primary outline-none transition-colors"
                                                    />
                                                    <p className="text-xs text-gray-500 mt-2">
                                                        Processing in ~{Math.ceil(analysisResult.rowCount / chunkSize)} parallel chunks
                                                    </p>
                                                </div>
                                            )}

                                            <div className="flex items-center justify-center gap-4">
                                                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/20">
                                                    <CheckCircle className="w-4 h-4 text-teal-400" />
                                                    <span className="font-paragraph text-sm text-teal-300">File Selected</span>
                                                </div>
                                                <button
                                                    onClick={removeFile}
                                                    className="p-2 rounded-full hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
                                                >
                                                    <X className="w-5 h-5" />
                                                </button>
                                            </div>
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            animate={dragActive ? { scale: 1.05 } : { scale: 1 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <div className="mx-auto mb-4 icon-box bg-transparent border-0"> {/* Override for upload icon if needed, or use standard */}
                                                <Upload className="w-6 h-6 text-primary" /> {/* Slightly larger icon here? Or keep standard? features uses w-5 h-5 in icon-box. Let's stick to standard icon-box sized wrapper but maybe center content */}
                                            </div>
                                            <h3 className="font-heading text-xl font-semibold mb-2 text-white">Drop your CSV file here</h3>
                                            <p className="font-paragraph text-muted-foreground mb-4">or click to browse</p>
                                            <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground font-paragraph">
                                                <span className="flex items-center gap-1">
                                                    <FileText className="w-4 h-4" />
                                                    CSV, TXT up to 10MB
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Lock className="w-4 h-4" />
                                                    End-to-end encrypted
                                                </span>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            {/* 2. Auto-Detection Settings Card */}
                            <div className="glass-card p-10">
                                <h3 className="font-heading text-xl font-semibold mb-6 flex items-center gap-3 text-white">
                                    <div className="icon-box w-10 h-10 rounded-lg"> {/* Slightly smaller icon box for header */}
                                        <FileText className="w-5 h-5 text-primary" />
                                    </div>
                                    Auto-Detection
                                </h3>
                                <div className="space-y-4">
                                    {detections.map((detection, index) => (
                                        <div
                                            key={detection.label}
                                            className="flex items-center justify-between py-3 px-4 border border-white/5 rounded-xl bg-black/20 hover:border-teal-500/30 transition-colors"
                                        >
                                            <div className="flex items-center gap-4">
                                                <detection.icon className="w-4 h-4 text-gray-400" />
                                                <span className="font-paragraph text-sm font-medium text-gray-200">{detection.label}</span>
                                            </div>
                                            <Switch
                                                checked={detection.enabled}
                                                onCheckedChange={() => toggleDetection(index)}
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* 3. Enterprise Security Card */}
                            <div className="glass-card p-10 flex flex-col h-full">
                                <h3 className="font-heading text-xl font-semibold mb-6 flex items-center gap-3 text-white">
                                    <div className="icon-box w-10 h-10 rounded-lg">
                                        <Shield className="w-5 h-5 text-primary" />
                                    </div>
                                    Enterprise Security
                                </h3>
                                <div className="space-y-4 flex-1">
                                    {securityFeatures.map((feature) => (
                                        <div
                                            key={feature.label}
                                            className="flex items-center gap-4 p-4 border border-white/5 rounded-xl bg-black/20"
                                        >
                                            <feature.icon className="w-5 h-5 text-primary" />
                                            <span className="font-paragraph text-sm font-medium text-gray-200">{feature.label}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-8 pt-6 border-t border-white/10">
                                    <p className="font-heading text-xs text-gray-500 mb-4 font-bold tracking-wider uppercase">Certifications</p>
                                    <div className="flex gap-2 flex-wrap">
                                        {['SOC 2', 'ISO 27001', 'HIPAA'].map(badge => (
                                            <span key={badge} className="px-3 py-1.5 rounded-lg border border-teal-500/20 text-[10px] font-mono font-medium text-teal-400 bg-teal-500/5">
                                                {badge}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* CTA Action */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex justify-center pt-8"
                        >
                            <button
                                onClick={handleSubmit}
                                disabled={!file || processing}
                                className={`group relative flex items-center gap-3 px-10 py-4 rounded-full text-lg font-bold transition-all duration-300
                                ${!file || processing
                                        ? 'bg-muted text-muted-foreground cursor-not-allowed'
                                        : 'bg-primary text-primary-foreground hover:shadow-[0_0_30px_rgba(45,212,191,0.3)] hover:-translate-y-1'
                                    }`}
                            >
                                {processing ? (
                                    <Loader2 className="w-6 h-6 animate-spin" />
                                ) : (
                                    <Zap className="w-6 h-6 fill-current" />
                                )}

                                {processing ? 'Processing Securely...' : 'Analyze & Mask PII'}

                                {!processing && (
                                    <Sparkles className="w-5 h-5 text-primary-foreground/70" />
                                )}
                            </button>
                        </motion.div>
                    </motion.div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
