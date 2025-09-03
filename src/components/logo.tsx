
import { cn } from "@/lib/utils";

export const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-8 w-8", className)}
      {...props}
    >
      <rect width="64" height="64" rx="16" fill="currentColor" className="text-primary/10" />
      <g className="text-primary" fill="currentColor">
        <path d="M36.5 20H27.5C26.1193 20 25 21.1193 25 22.5V31.5C25 32.8807 26.1193 34 27.5 34H36.5C37.8807 34 39 32.8807 39 31.5V22.5C39 21.1193 37.8807 20 36.5 20Z" />
        <path d="M32 39C29.2386 39 27 41.2386 27 44H37C37 41.2386 34.7614 39 32 39Z" />
        <circle cx="32" cy="15" r="4" />
        <circle cx="20" cy="40" r="4" />
        <circle cx="44" cy="40" r="4" />
        <path d="M32 19V30" stroke="hsl(var(--primary-foreground))" strokeWidth="2" strokeLinecap="round"/>
        <path d="M23 40L30 32" stroke="hsl(var(--primary-foreground))" strokeWidth="2" strokeLinecap="round"/>
        <path d="M41 40L34 32" stroke="hsl(var(--primary-foreground))" strokeWidth="2" strokeLinecap="round"/>
      </g>
    </svg>
  );
  
