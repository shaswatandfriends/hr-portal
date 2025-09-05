
"use client";

import { cn } from "@/lib/utils";
import * as React from "react";
import { db } from "@/lib/firebase";
import { doc, onSnapshot } from "firebase/firestore";
import Image from "next/image";

const DefaultLogo = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      viewBox="0 0 250 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
        <defs>
            <linearGradient id="gold-gradient" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FDE08D" />
            <stop offset="100%" stopColor="#D4A01D" />
            </linearGradient>
            <linearGradient id="teal-gradient" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#1E4D5A" />
            <stop offset="100%" stopColor="#11323B" />
            </linearGradient>
            <linearGradient id="text-gradient" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#FDE08D" />
                <stop offset="100%" stopColor="#e7be58" />
            </linearGradient>
        </defs>

        <g>
            {/* Shield */}
            <path
            d="M36.19,2.52 C33.41,0.84 30.07,0 26.52,0 L26.52,0 C11.87,0 0,11.87 0,26.52 L0,116.81 C0,123.64 2.38,130.03 6.64,135.03 L6.64,135.03 C18.73,149.33 36.4,158.00 56.02,158.00 L193.98,158.00 C213.6,158.00 231.27,149.33 243.36,135.03 L243.36,135.03 C247.62,130.03 250,123.64 250,116.81 L250,26.52 C250,11.87 238.13,0 223.48,0 L213.81,0 C210.26,0 206.92,0.84 204.14,2.52 L125,50.33 L36.19,2.52 Z"
            fill="url(#teal-gradient)"
            stroke="url(#text-gradient)"
            strokeWidth="3"
            />

            {/* DNP Stylized Icon */}
            <g transform="translate(45, 40) scale(0.6)">
              <path 
                d="M60,20 C40,20 40,50 40,70 L40,150 C40,170 40,200 60,200 L100,200 C120,200 130,190 130,170 L130,140 L90,140 C80,140 80,130 80,120 L80,100 C80,90 80,80 90,80 L130,80 L130,50 C130,30 120,20 100,20 L60,20 Z"
                fill="url(#gold-gradient)"
              />
              <path
                d="M170,20 L210,20 C230,20 240,30 240,50 L240,170 C240,190 230,200 210,200 L170,200 L170,140 L200,140 C210,140 210,130 210,120 L210,100 C210,90 210,80 200,80 L170,80 L170,20 Z"
                fill="url(#gold-gradient)"
              />
              <path
                d="M130,80 L90,140 L170,140 L210,80 L130,80 Z"
                fill="url(#teal-gradient)"
                stroke="#D4A01D"
                strokeWidth="4"
              />
            </g>
        </g>
        
        {/* Text */}
        <text x="125" y="210" fontFamily="Space Grotesk, sans-serif" fontSize="60" fontWeight="bold" textAnchor="middle" fill="url(#text-gradient)">
            DNP
        </text>
        <text x="125" y="250" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="500" textAnchor="middle" fill="url(#text-gradient)" letterSpacing="2">
            HR NETWORK
        </text>
    </svg>
);


export const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => {
  const [logoUrl, setLogoUrl] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const docRef = doc(db, "config", "branding");
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        setLogoUrl(docSnap.data().logoUrl);
      } else {
        setLogoUrl(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    // You can return a placeholder skeleton loader here
    return <div className={cn("h-12 w-12 bg-muted rounded", className)} />;
  }

  if (logoUrl) {
    return (
        <div className={cn("relative", className)} style={{height: '48px', width: 'auto'}}>
            <Image 
                src={logoUrl} 
                alt="Company Logo" 
                fill
                style={{ objectFit: 'contain' }}
                priority
            />
        </div>
    );
  }

  return <DefaultLogo className={cn("h-12 w-12", className)} {...props} />;
};
