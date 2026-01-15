import React from 'react';
import { LucideIcon } from 'lucide-react';

interface Button3DProps {
  label: string;
  icon: LucideIcon;
  color: string;
  onClick: () => void;
  className?: string;
}

export function Button3D({ label, icon: Icon, color, onClick, className = '' }: Button3DProps) {
  const colorClasses: Record<string, string> = {
    pink: 'from-pink-400 to-pink-600 hover:from-pink-500 hover:to-pink-700 shadow-pink-300',
    green: 'from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 shadow-green-300',
    blue: 'from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 shadow-blue-300',
    yellow: 'from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 shadow-yellow-300',
    purple: 'from-purple-400 to-purple-600 hover:from-purple-500 hover:to-purple-700 shadow-purple-300',
    orange: 'from-orange-400 to-orange-600 hover:from-orange-500 hover:to-orange-700 shadow-orange-300',
    red: 'from-red-400 to-red-600 hover:from-red-500 hover:to-red-700 shadow-red-300',
  };

  const bgGradient = colorClasses[color] || colorClasses.blue;

  return (
    <button
      onClick={onClick}
      className={`
        relative group
        flex flex-col items-center justify-center
        px-6 py-8
        bg-gradient-to-b ${bgGradient}
        text-white font-bold text-center
        rounded-xl
        shadow-lg hover:shadow-2xl
        transform transition-all duration-200
        hover:scale-105 active:scale-95
        border-b-4 border-opacity-50
        ${color === 'pink' ? 'border-pink-700' : ''}
        ${color === 'green' ? 'border-green-700' : ''}
        ${color === 'blue' ? 'border-blue-700' : ''}
        ${color === 'yellow' ? 'border-yellow-700' : ''}
        ${color === 'purple' ? 'border-purple-700' : ''}
        ${color === 'orange' ? 'border-orange-700' : ''}
        ${color === 'red' ? 'border-red-700' : ''}
        ${className}
      `}
    >
      {/* Efeito de luz 3D */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

      {/* Ícone */}
      <Icon className="w-8 h-8 mb-2 relative z-10" />

      {/* Label */}
      <span className="text-sm relative z-10 leading-tight">{label}</span>

      {/* Efeito de sombra 3D */}
      <div className="absolute -bottom-1 left-2 right-2 h-1 bg-black/20 rounded-full blur-sm" />
    </button>
  );
}
