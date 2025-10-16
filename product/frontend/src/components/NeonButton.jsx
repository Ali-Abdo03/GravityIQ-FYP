export default function NeonButton({ label, onClick }) {
    return (
      <button
        onClick={onClick}
        className="px-6 py-2 bg-neonBlue text-white font-semibold rounded-full shadow-neon hover:scale-105 transition-all duration-300"
      >
        {label}
      </button>
    )
  }
  