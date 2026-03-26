import React, { useEffect, useState } from 'react';

const BearTransition = ({ isActive, onComplete }) => {
    const [stage, setStage] = useState('idle'); // idle, pulling, covering, revealing

    useEffect(() => {
        if (isActive) {
            setStage('pulling');
            const timer1 = setTimeout(() => setStage('covering'), 500);
            const timer2 = setTimeout(() => {
                setStage('revealing');
                if (onComplete) onComplete();
            }, 1500);
            const timer3 = setTimeout(() => setStage('idle'), 2500);
            return () => {
                clearTimeout(timer1);
                clearTimeout(timer2);
                clearTimeout(timer3);
            };
        }
    }, [isActive, onComplete]);

    if (stage === 'idle') return null;

    return (
        <div className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden">
            {/* The Curtain/Screen - Now sliding horizontally */}
            <div
                className={`absolute inset-0 bg-indigo-600 transition-transform duration-800 ease-in-out ${stage === 'pulling' ? '-translate-x-full' :
                        stage === 'covering' ? 'translate-x-0' :
                            'translate-x-full'
                    }`}
            >
                {/* The Bear "Pulling from the side" */}
                <div className={`absolute top-1/2 -translate-y-1/2 w-56 h-56 transition-all duration-500 ${stage === 'pulling' ? 'right-[-80px]' :
                        stage === 'covering' ? 'right-[10px]' :
                            'right-[-150px]'
                    }`}>
                    <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl">
                        <defs>
                            <linearGradient id="polarGradientSide" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style={{ stopColor: '#FFFFFF', stopOpacity: 1 }} />
                                <stop offset="100%" style={{ stopColor: '#E0F7FA', stopOpacity: 1 }} />
                            </linearGradient>
                        </defs>

                        {/* Bear Head - rotated to look like it's pulling sideways */}
                        <g transform="rotate(-10, 100, 100)">
                            <circle cx="100" cy="100" r="70" fill="url(#polarGradientSide)" />
                            <circle cx="55" cy="55" r="28" fill="#FFFFFF" />
                            <circle cx="145" cy="55" r="28" fill="#FFFFFF" />

                            {/* Determined Eyes */}
                            <g transform="translate(0, 10)">
                                <circle cx="80" cy="85" r="8" fill="#263238" />
                                <circle cx="120" cy="85" r="8" fill="#263238" />
                                <path d="M70 75 L90 80 M110 80 L130 75" stroke="#263238" strokeWidth="3" />
                            </g>

                            {/* Left Paws - Grabbing the left edge of its 'box' (which is the right edge of the curtain) */}
                            <g transform="translate(-40, 0)">
                                <circle cx="50" cy="140" r="22" fill="#FFFFFF" stroke="#E0E0E0" strokeWidth="2" />
                                <circle cx="50" cy="80" r="22" fill="#FFFFFF" stroke="#E0E0E0" strokeWidth="2" />
                                {/* Pink pads visible while pulling */}
                                <circle cx="45" cy="140" r="8" fill="#FFEBEE" />
                                <circle cx="45" cy="80" r="8" fill="#FFEBEE" />
                            </g>
                        </g>
                    </svg>
                </div>

                {/* Loading Text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="w-24 h-24 mb-4 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                    <h2 className="text-white text-3xl font-bold italic tracking-widest animate-pulse">MOON TRANSITION...</h2>
                </div>
            </div>
        </div>
    );
};

export default BearTransition;
