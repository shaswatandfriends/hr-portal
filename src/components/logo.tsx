
"use client";

import { cn } from "@/lib/utils";
import * as React from "react";
import Image from "next/image";
import { Building2 } from "lucide-react";

export const Logo = ({ className, logoUrl, ...props }: React.SVGProps<SVGSVGElement> & { logoUrl?: string | null }) => {
  if (logoUrl) {
    return (
        <div className={cn("relative", className)}>
             <Image 
                src={logoUrl} 
                alt="Company Logo" 
                fill
                sizes="100vw"
                style={{ objectFit: 'contain' }}
                priority
            />
        </div>
    );
  }

  return <Building2 className={cn("h-6 w-6", className)} {...props} />;
};
