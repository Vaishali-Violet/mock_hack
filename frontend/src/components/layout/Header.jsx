import { Link, useLocation } from 'react-router-dom'
import { Shield, Menu, X } from 'lucide-react'
import { useSelector, useDispatch } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { toggleMenu, closeMenu } from '../../store/uiSlice'

export default function Header() {
    const isMenuOpen = useSelector((state) => state.ui.isMenuOpen)
    const dispatch = useDispatch()
    const location = useLocation()

    const navLinks = [
        { href: '/#features', label: 'Features' },
        { href: '/#process', label: 'How it Works' },
        { href: '/upload', label: 'Upload' },
    ]

    const isActive = (href) => location.pathname === href

    return (
        <header className="fixed top-0 left-0 right-0 z-50 flex items-center h-24 px-6 md:px-12 transition-all duration-300 bg-[#0a1212]/80 backdrop-blur-md border-b border-white/5">
            <div className="w-full max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-3 group">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center shadow-lg shadow-teal-500/20 group-hover:scale-105 transition-transform duration-300">
                        <Shield className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-semibold text-xl text-white tracking-tight group-hover:text-teal-400 transition-colors">
                        DataVeil
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-10">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            to={link.href}
                            className={`font-paragraph text-sm font-medium tracking-wide transition-all duration-300 relative py-1 ${isActive(link.href)
                                ? 'text-teal-400'
                                : 'text-gray-400 hover:text-white'
                                }`}
                        >
                            {link.label}
                            {isActive(link.href) && (
                                <motion.div
                                    layoutId="nav-pill"
                                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-teal-400 rounded-full"
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}
                        </Link>
                    ))}
                </nav>

                {/* CTA Button */}
                <div className="hidden md:flex items-center gap-4">
                    <Link to="/upload">
                        <button className="px-7 py-3 rounded-full bg-teal-500 text-[#0a1212] font-bold text-sm hover:bg-teal-400 hover:shadow-[0_0_20px_rgba(45,212,191,0.4)] transition-all duration-300 transform hover:-translate-y-0.5">
                            Get Started
                        </button>
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 text-gray-300 hover:text-white hover:bg-white/5 rounded-full transition-colors"
                    onClick={() => dispatch(toggleMenu())}
                >
                    {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Navigation Dropdown */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0, marginTop: 0 }}
                        animate={{ opacity: 1, height: 'auto', marginTop: 8 }}
                        exit={{ opacity: 0, height: 0, marginTop: 0 }}
                        className="md:hidden overflow-hidden w-full absolute top-24 left-0 right-0 px-6 pb-6 bg-[#0b1212]/95 backdrop-blur-xl border-b border-white/10"
                    >
                        <div className="flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    to={link.href}
                                    onClick={() => dispatch(closeMenu())}
                                    className={`px-4 py-4 rounded-xl font-heading text-lg font-medium transition-colors flex items-center justify-between ${isActive(link.href)
                                        ? 'bg-teal-500/10 text-teal-400'
                                        : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                        }`}
                                >
                                    {link.label}
                                    {isActive(link.href) && <div className="w-1.5 h-1.5 rounded-full bg-teal-400" />}
                                </Link>
                            ))}
                            <div className="h-px bg-white/5 my-2" />
                            <Link
                                to="/upload"
                                onClick={() => dispatch(closeMenu())}
                            >
                                <button className="w-full px-5 py-4 rounded-xl bg-teal-500 text-[#0a1212] font-bold text-lg hover:bg-teal-400 transition-colors">
                                    Get Started
                                </button>
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}
