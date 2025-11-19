"use client";

import { motion } from "framer-motion";

export default function OutlinePathDraw() {
    return (
        <motion.svg
            width="100%"
            height="100%"
            viewBox="0 0 800 400"
            preserveAspectRatio="xMidYMid meet"
            style={{
                position: 'absolute',
                top: '0',
                left: '0',
                zIndex: -1,
                pointerEvents: 'none'
            }}
        >
            <motion.path
                d={`
                    M 2 -5
                    H 752    
                    V 190     
                    H 2       
                    V 375      
                    H 752      
                `}
                stroke="#4ff0b7"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
                style={{ filter: 'drop-shadow(0 0 2px #4ff0b7)' }}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{
                    pathLength: [0, 1, 1, 0],
                    opacity: [0, 1, 1, 0],
                }}
                transition={{
                    duration: 4,
                    ease: "easeInOut",
                    repeat: Infinity,
                    repeatDelay: 2,
                    delay: 6 // Initial delay to wait for name animation
                }}
            />
        </motion.svg>
    );
}