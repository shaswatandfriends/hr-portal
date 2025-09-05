import { cn } from "@/lib/utils";

export const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
    <svg
      viewBox="0 0 250 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-12 w-12", className)}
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

            {/* Pegasus */}
            <path
            d="M165.8,51.5c-3.1-1.3-6.5-2-10.2-2c-15.4,0-28,12.6-28,28s12.6,28,28,28c3.7,0,7.1-0.7,10.2-2l-10.2,10.2l-28-28l28-28L165.8,51.5z M125,87.5c-6.6,0-12-5.4-12-12s5.4-12,12-12s12,5.4,12,12S131.6,87.5,125,87.5z"
            fill="url(#gold-gradient)"
            />
            <path
            d="M152.8,111.5c-7.7,0-14-6.3-14-14s6.3-14,14-14c3.9,0,7.4,1.6,9.9,4.1l-10,10C154.4,101.4,152.8,103.5,152.8,111.5z"
            fill="#11323B"
            />
            <path
            d="M125,51.5l-20.2,20.2l-2.8-2.8c-1.6-1.6-3.8-2.5-6-2.5c-4.7,0-8.5,3.8-8.5,8.5s3.8,8.5,8.5,8.5c2.2,0,4.4-0.9,6-2.5l2.8-2.8l20.2,20.2l-20.2,20.2l-2.8-2.8c-1.6-1.6-3.8-2.5-6-2.5c-4.7,0-8.5,3.8-8.5,8.5s3.8,8.5,8.5,8.5c2.2,0,4.4-0.9,6-2.5l2.8-2.8L125,145.5l20.2-20.2l2.8,2.8c1.6,1.6,3.8,2.5,6,2.5c4.7,0,8.5-3.8,8.5-8.5s-3.8-8.5-8.5-8.5c-2.2,0-4.4,0.9-6,2.5l-2.8,2.8L125,95.5l20.2-20.2l2.8,2.8c1.6,1.6,3.8,2.5,6,2.5c4.7,0,8.5-3.8,8.5-8.5s-3.8-8.5-8.5-8.5c-2.2,0-4.4,0.9-6,2.5l-2.8,2.8L125,51.5z"
            fill="url(#gold-gradient)"
            transform="matrix(0.9, 0, 0, 0.9, 12, 12)"
            />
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
