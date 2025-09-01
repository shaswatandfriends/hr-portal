
"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip";

interface CircularProgressProps {
  progress: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
  tooltipContent?: React.ReactNode;
}

export const CircularProgress = ({
  progress,
  size = 100,
  strokeWidth = 10,
  className,
  tooltipContent,
  children
}: React.PropsWithChildren<CircularProgressProps>) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  const progressCircle = (
    <div className={cn("relative", className)} style={{ width: size, height: size }}>
      <svg className="absolute inset-0" width={size} height={size}>
        <circle
          className="text-muted"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <circle
          className="text-primary"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 0.5s ease-out" }}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      {children ? (
        <div className="absolute inset-0 flex items-center justify-center">
            {children}
        </div>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center text-sm font-medium text-foreground">
            {Math.round(progress)}%
        </div>
      )}
    </div>
  );

  if (tooltipContent) {
    return (
       <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="cursor-pointer">
              {progressCircle}
            </div>
          </TooltipTrigger>
          <TooltipContent>
            {tooltipContent}
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    )
  }

  return progressCircle;
};
