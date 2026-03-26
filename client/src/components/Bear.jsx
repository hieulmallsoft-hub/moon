import React, { useState, useEffect } from 'react';

const Bear = ({ isHiding, passwordLength = 0 }) => {
    const [isPeeking, setIsPeeking] = useState(false);

    // Trigger peeking effect when password length changes if isHiding is true
    useEffect(() => {
        if (isHiding && passwordLength > 0) {
            setIsPeeking(true);
            const timer = setTimeout(() => setIsPeeking(false), 500); // Peeks briefly
            return () => clearTimeout(timer);
        } else {
            setIsPeeking(false);
        }
    }, [passwordLength, isHiding]);

    return (
        <div className="flex justify-center mb-6">
            <div className="relative w-40 h-40 group">
                <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-xl">
                    <defs>
                        <linearGradient id="polarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style={{ stopColor: '#FFFFFF', stopOpacity: 1 }} />
                            <stop offset="100%" style={{ stopColor: '#E0F7FA', stopOpacity: 1 }} />
                        </linearGradient>
                        <radialGradient id="earInner" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" style={{ stopColor: '#FFCDD2', stopOpacity: 1 }} />
                            <stop offset="100%" style={{ stopColor: '#F8BBD0', stopOpacity: 1 }} />
                        </radialGradient>
                    </defs>

                    {/* Ears */}
                    <circle cx="55" cy="55" r="28" fill="#FFFFFF" stroke="#E0E0E0" strokeWidth="1" />
                    <circle cx="145" cy="55" r="28" fill="#FFFFFF" stroke="#E0E0E0" strokeWidth="1" />
                    <circle cx="55" cy="55" r="14" fill="url(#earInner)" />
                    <circle cx="145" cy="55" r="14" fill="url(#earInner)" />

                    {/* Head Body */}
                    <circle cx="100" cy="100" r="70" fill="url(#polarGradient)" stroke="#E0E0E0" strokeWidth="1" />

                    {/* Muzzle */}
                    <ellipse cx="100" cy="130" rx="35" ry="30" fill="#FFFFFF" stroke="#F5F5F5" strokeWidth="1" />

                    {/* Eyes - Peeking logic applied here */}
                    <g className="eyes">
                        {/* Left Eye */}
                        <g style={{
                            transform: isPeeking ? 'translateY(2px) scaleY(0.5)' : (isHiding ? 'scaleY(0.1)' : 'scaleY(1)'),
                            transition: 'all 0.2s ease-in-out',
                            transformOrigin: '80px 95px'
                        }}>
                            <circle cx="80" cy="95" r="7" fill="#263238" />
                            <circle cx="82" cy="92" r="2.5" fill="#fff" />
                        </g>

                        {/* Right Eye */}
                        <g style={{
                            transform: isPeeking ? 'translateY(2px) scaleY(0.5)' : (isHiding ? 'scaleY(0.1)' : 'scaleY(1)'),
                            transition: 'all 0.2s ease-in-out',
                            transformOrigin: '120px 95px'
                        }}>
                            <circle cx="120" cy="95" r="7" fill="#263238" />
                            <circle cx="122" cy="92" r="2.5" fill="#fff" />
                        </g>
                    </g>

                    {/* Nose & Smile */}
                    <path d="M100 120 L100 130 M90 135 Q100 145 110 135" fill="none" stroke="#263238" strokeWidth="2.5" strokeLinecap="round" />
                    <circle cx="100" cy="118" r="6" fill="#263238" />

                    {/* Animated Paws (White Polar Bear Paws) */}
                    <g style={{
                        transition: 'all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
                        transform: isHiding ? (isPeeking ? 'translateY(-35px)' : 'translateY(-50px)') : 'translateY(0)',
                    }}>
                        {/* Left Paw */}
                        <circle cx="50" cy="165" r="28" fill="#FFFFFF" stroke="#E0E0E0" strokeWidth="1" style={{
                            transition: 'all 0.6s',
                            transform: isHiding ? 'translateX(30px) translateY(-35px) rotate(15deg)' : 'none',
                            filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))'
                        }} />
                        {/* Right Paw */}
                        <circle cx="150" cy="165" r="28" fill="#FFFFFF" stroke="#E0E0E0" strokeWidth="1" style={{
                            transition: 'all 0.6s',
                            transform: isHiding ? 'translateX(-30px) translateY(-35px) rotate(-15deg)' : 'none',
                            filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))'
                        }} />

                        {/* Paw pads (Pink for Polar Bear) */}
                        <g style={{
                            opacity: isHiding ? 0.8 : 0,
                            transition: 'opacity 0.4s',
                        }}>
                            <circle cx="80" cy="130" r="6" fill="#FFEBEE" />
                            <circle cx="120" cy="130" r="6" fill="#FFEBEE" />
                        </g>
                    </g>
                </svg>

                {/* Subtle background glow */}
                <div className={`absolute inset-0 bg-blue-100/30 rounded-full blur-3xl transition-opacity duration-500 ${isHiding ? 'opacity-100' : 'opacity-0'}`}></div>
            </div>
        </div>
    );
};

export default Bear;
