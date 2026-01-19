import { motion } from "framer-motion";

const Switch = ({ checked, onCheckedChange, mode = 'mask' }) => {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            onClick={() => onCheckedChange(!checked)}
            className={`
                relative inline-flex h-8 w-14 items-center rounded-full transition-all duration-300 focus-visible:outline-none 
                ${checked
                    ? (mode === 'encrypt'
                        ? "bg-gradient-to-r from-purple-500 to-indigo-500 shadow-[0_0_15px_rgba(168,85,247,0.5)]"
                        : "bg-gradient-to-r from-[#667eea] to-[#764ba2] shadow-[0_0_15px_rgba(102,126,234,0.5)]")
                    : "bg-gray-700/50 border-2 border-white/10 hover:border-white/20"}
            `}
        >
            <span className="sr-only">Toggle setting</span>
            <motion.span
                layout
                transition={{
                    type: "spring",
                    stiffness: 500,
                    damping: 30
                }}
                className={`
                    pointer-events-none block h-5 w-5 rounded-full shadow-lg ring-0 transition-transform bg-white
                    ${checked
                        ? "translate-x-7 shadow-[0_0_10px_rgba(255,255,255,0.5)]"
                        : "translate-x-1"}
                `}
            />
        </button>
    );
};

export default Switch;
