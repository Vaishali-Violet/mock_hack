import { Shield } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
    return (
        <footer className="border-t border-white/5 bg-[#080f0f]">
            <div className="max-w-[1100px] mx-auto px-6 py-12">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    {/* Logo */}
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center">
                            <Shield className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-semibold text-white">DataVeil</span>
                    </div>

                    {/* Links */}
                    <nav className="flex items-center gap-8">
                        <Link to="/" className="text-sm text-gray-400 hover:text-white transition-colors">
                            Home
                        </Link>
                        <Link to="/upload" className="text-sm text-gray-400 hover:text-white transition-colors">
                            Upload
                        </Link>
                        <Link to="/about" className="text-sm text-gray-400 hover:text-white transition-colors">
                            About
                        </Link>
                    </nav>

                    {/* Copyright */}
                    <p className="text-sm text-gray-500">
                        © 2026 DataVeil. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    )
}
