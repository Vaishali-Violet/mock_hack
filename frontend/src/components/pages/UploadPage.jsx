import { useEffect, useState, useCallback } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { setFile, setProcessing, setAnalysisResult, toggleDetection, resetUploadState, setProcessingMode, setChunkSize } from '../../store/uploadSlice'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Upload, FileText, Shield, Lock,
    CheckCircle, Trash, Zap, Loader2, Sparkles, Phone, CreditCard, User, MapPin, Mail, X, CloudUpload, Settings2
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
    { icon: Shield, label: "Aadhaar Number", type: "Aadhaar", enabled: true },
    { icon: Mail, label: "Email Addresses", type: "Email", enabled: true },
    { icon: FileText, label: "PAN Number", type: "PAN", enabled: true },
    { icon: CreditCard, label: "Credit Cards", type: "Credit Card", enabled: true },
    { icon: Phone, label: "Phone Numbers", type: "Phone", enabled: true },
];

const securityFeatures = [
    { icon: Lock, label: "256-bit AES Encryption" },
    { icon: FileText, label: "Auto-delete after processing" },
    { icon: Shield, label: "GDPR & HIPAA Compliant" },
];

export default function UploadPage() {
    const navigate = useNavigate()
    const dispatch = useDispatch()

    // Redux State
    const uploadState = useSelector((state) => state.upload)
    const { file, processing, analysisResult, detections, chunkSize, mode } = uploadState || {};

    // Local UI state for hydration/drag
    const [dragActive, setDragActive] = useState(false)

    // Form hooks
    const { formState: { errors }, setError, clearErrors, register } = useForm({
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
            dispatch(setFile(null))
            toast.error(result.error.errors[0].message)
            return
        }
        dispatch(setFile(selectedFile))

        // Analyze file immediately
        try {
            toast.info('Analyzing file structure...')
            const analysis = await analyzeCsv(selectedFile)
            dispatch(setAnalysisResult(analysis))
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
        dispatch(setProcessing(true))
        try {
            await new Promise(r => setTimeout(r, 1000))

            let result;

            // Get enabled detection types
            const enabledTypes = detections
                .filter(d => d.enabled)
                .map(d => d.type);

            // Check if we should use split processing
            if (analysisResult && analysisResult.rowCount > 100) {
                // Split processing
                const response = await maskSplit(analysisResult.fileId, chunkSize, file.name, enabledTypes, mode)
                result = {
                    mode: 'split',
                    files: response.files,
                    mergedFile: response.mergedFile,
                    totalChunks: response.totalChunks,
                    analysisSkipped: response.analysisSkipped,
                    detections: response.detections || [],
                    fileSize: response.fileSize,
                    originalName: file.name,
                    enabledTypes: enabledTypes // Store for results page if needed
                }
            } else {
                // Standard processing
                result = await maskCsv(file, enabledTypes, mode)
                result.enabledTypes = enabledTypes
            }

            sessionStorage.setItem('detectionResults', JSON.stringify({
                ...result,
                processingMode: mode,
                uploadDate: new Date().toISOString()
            }))

            toast.success('Processing complete!')
            navigate('/results')
        } catch (err) {
            console.error('Upload error:', err)
            const errorMessage = err.response?.data?.detail || 'Processing failed. Please try again.';
            toast.error(errorMessage)
        } finally {
            dispatch(setProcessing(false))
        }
    }

    const handleToggleDetection = (index) => {
        dispatch(toggleDetection(index))
    };

    const removeFileHandler = (e) => {
        e.stopPropagation();
        dispatch(setFile(null));
        dispatch(setAnalysisResult(null));
    };

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Header />

            <main className="flex-1 pt-40 pb-32 relative z-10 px-2 sm:px-4">
                <div className="max-w-3xl mx-auto w-full">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="space-y-8"
                    >
                        {/* 1. Upload Section - Redesigned to be separate with dashed border */}
                        <div className="text-center pt-8 pb-4">
                            <CloudUpload className="w-20 h-20 text-teal-500 mx-auto mb-6" />
                            <h2 className="font-heading text-4xl font-bold text-white mb-4">Drop your CSV file here</h2>
                            <p className="font-paragraph text-xl text-gray-400">or click to browse</p>
                        </div>

                        <div className="flex justify-center mb-8">
                            <div className="bg-white/5 p-1 rounded-xl flex items-center border border-white/10">
                                <button
                                    type="button"
                                    onClick={() => dispatch(setProcessingMode('mask'))}
                                    className={`px-8 py-3 rounded-lg text-sm font-bold transition-all duration-300 ${mode === 'mask'
                                        ? 'bg-teal-500 text-black shadow-lg shadow-teal-500/20'
                                        : 'text-gray-400 hover:text-white'
                                        }`}
                                >
                                    Masking
                                </button>
                                <button
                                    type="button"
                                    onClick={() => dispatch(setProcessingMode('encrypt'))}
                                    className={`px-8 py-3 rounded-lg text-sm font-bold transition-all duration-300 ${mode === 'encrypt'
                                        ? 'bg-purple-500 text-black shadow-lg shadow-purple-500/20'
                                        : 'text-gray-400 hover:text-white'
                                        }`}
                                >
                                    Encryption
                                </button>
                            </div>
                        </div>

                        <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }} className="w-full">
                            <div
                                className={`border-3 border-dashed rounded-3xl p-20 transition-all duration-300 w-full ${dragActive
                                    ? (mode === 'encrypt' ? "border-purple-500 bg-purple-500/5" : "border-teal-500 bg-teal-500/5")
                                    : (mode === 'encrypt' ? "border-purple-500/30 hover:border-purple-500/50 hover:bg-purple-500/5" : "border-teal-500/30 hover:border-teal-500/50 hover:bg-teal-500/5")
                                    }`}
                                onDragEnter={handleDrag}
                                onDragLeave={handleDrag}
                                onDragOver={handleDrag}
                                onDrop={handleDrop}
                                onClick={() => !file && document.getElementById('file-upload')?.click()}
                            >
                                <input
                                    type="file"
                                    id="file-upload"
                                    {...register('file')}
                                    className="hidden"
                                    accept=".csv,.txt"
                                    onChange={handleFileChange}
                                />

                                <AnimatePresence mode='wait'>
                                    {file ? (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            className="text-center"
                                        >
                                            <div className={`inline-flex items-center gap-3 bg-white/10 px-6 py-4 rounded-xl border border-white/10 ${mode === 'encrypt' ? 'shadow-[0_0_15px_rgba(168,85,247,0.2)] border-purple-500/30' : ''}`}>
                                                <FileText className={`w-6 h-6 ${mode === 'encrypt' ? 'text-purple-400' : 'text-teal-400'}`} />
                                                <div className="text-left">
                                                    <h3 className="font-bold text-white text-sm">{file.name}</h3>
                                                    <p className="text-xs text-gray-400">{(file.size / 1024).toFixed(0)} KB</p>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={removeFileHandler}
                                                    className="ml-4 p-2 hover:bg-white/10 rounded-full transition-colors"
                                                >
                                                    <X className="w-4 h-4 text-gray-400 hover:text-red-400" />
                                                </button>
                                            </div>
                                            {analysisResult && analysisResult.rowCount > 100 && (
                                                <div className={`mt-6 p-4 rounded-xl border ${mode === 'encrypt' ? 'border-purple-500/20 bg-purple-500/5' : 'border-orange-500/20 bg-orange-500/5'}`}>
                                                    <div className="flex items-center justify-center gap-2 text-sm mb-3">
                                                        <Zap className={`w-4 h-4 ${mode === 'encrypt' ? 'text-purple-400' : 'text-orange-400'}`} />
                                                        <span className={mode === 'encrypt' ? 'text-purple-400' : 'text-orange-400'}>
                                                            Large File Detected ({analysisResult.rowCount} rows)
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center justify-center gap-4">
                                                        <label className="text-xs text-gray-400">Rows per chunk:</label>
                                                        <input
                                                            type="number"
                                                            value={chunkSize}
                                                            onChange={(e) => dispatch(setChunkSize(Number(e.target.value) || 200))}
                                                            min="50"
                                                            max="5000"
                                                            step="50"
                                                            className={`w-24 px-3 py-2 rounded-lg text-center text-sm font-mono text-white bg-black/30 border focus:outline-none focus:ring-2 ${mode === 'encrypt' ? 'border-purple-500/30 focus:ring-purple-500/50' : 'border-orange-500/30 focus:ring-orange-500/50'}`}
                                                        />
                                                        <span className={`text-xs ${mode === 'encrypt' ? 'text-purple-400' : 'text-orange-400'}`}>
                                                            = {Math.ceil(analysisResult.rowCount / chunkSize)} chunks
                                                        </span>
                                                    </div>
                                                </div>
                                            )}
                                        </motion.div>

                                    ) : (
                                        <div className="text-center space-y-4">
                                            <span className="inline-flex items-center gap-2 text-lg text-gray-500 border border-white/10 px-6 py-3 rounded-full bg-white/5">
                                                <FileText className="w-5 h-5" /> CSV, TXT up to 1GB
                                            </span>
                                            <span className="inline-flex items-center gap-2 text-lg text-gray-500 border border-white/10 px-6 py-3 rounded-full bg-white/5 ml-3">
                                                <Lock className="w-5 h-5" /> End-to-end encrypted
                                            </span>
                                        </div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </form>

                        {/* 2. Auto-Detection Settings Card */}
                        <div className={`border border-white/10 rounded-2xl bg-[#0A0F13] overflow-hidden ${mode === 'encrypt' ? 'shadow-[0_0_30px_rgba(168,85,247,0.05)] border-purple-500/20 box-border' : ''}`}>
                            <div className="p-8 border-b border-white/5">
                                <h3 className={`font-heading text-2xl font-bold flex items-center gap-3 ${mode === 'encrypt' ? 'text-purple-400' : 'text-teal-400'}`}>
                                    <Sparkles className="w-6 h-6" />
                                    Auto-Detection
                                </h3>
                            </div>
                            <div className="divide-y divide-white/5">
                                {detectionTypes.map((type, index) => (
                                    <div
                                        key={type.label}
                                        className="flex items-center justify-between py-4 px-6 hover:bg-white/[0.02] transition-colors"
                                    >
                                        <div className="flex items-center gap-6">
                                            <type.icon className="w-6 h-6 text-gray-400" />
                                            <span className="font-paragraph text-lg text-gray-200">{type.label}</span>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className={`text-[10px] font-bold tracking-wider ${mode === 'encrypt' ? 'text-purple-500' : 'text-teal-500'}`}>AUTO</span>
                                            <Switch
                                                checked={detections[index]?.enabled ?? true}
                                                onCheckedChange={() => handleToggleDetection(index)}
                                                mode={mode}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* CTA Action */}
                        <motion.div>
                            <button
                                onClick={handleSubmit}
                                type="submit"
                                disabled={!file || processing}
                                className={`w-full group relative flex items-center justify-center gap-3 py-8 rounded-2xl text-2xl font-bold transition-all duration-300 shadow-lg
                                    ${!file || processing
                                        ? 'bg-white/5 text-gray-500 border border-white/5 cursor-not-allowed'
                                        : (mode === 'encrypt'
                                            ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:shadow-purple-500/25'
                                            : 'bg-gradient-to-r from-teal-500 to-emerald-500 text-black hover:shadow-teal-500/25') + ' hover:shadow-2xl hover:-translate-y-0.5'
                                    }`}
                            >
                                {processing ? (
                                    <Loader2 className="w-8 h-8 animate-spin" />
                                ) : (
                                    <Shield className="w-8 h-8 fill-current opacity-80" />
                                )}
                                {processing ? 'Processing...' : (mode === 'encrypt' ? 'Secure & Encrypt Data' : 'Secure & Mask Data')}
                            </button>

                            <div className="mt-6 flex justify-center gap-6 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                                {['Scalable', 'No Persistence', 'Secure'].map(badge => (
                                    <span key={badge} className="text-[10px] font-mono tracking-widest text-teal-500/80 border-b border-teal-500/20 pb-0.5">
                                        {badge}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
