"use client";

import { useState } from "react";
import { ExternalLink, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface PublicLinkCardProps {
  link: {
    id: string;
    title: string;
    url: string;
  };
}

export const PublicLinkCard = ({ link }: PublicLinkCardProps) => {
  const [isPressed, setIsPressed] = useState(false);

  const handleClick = () => {
    window.open(link.url, "_blank", "noopener,noreferrer");
  };

  const handleMouseDown = () => setIsPressed(true);
  const handleMouseUp = () => setIsPressed(false);
  const handleMouseLeave = () => setIsPressed(false);

  return (
    <Card
      className={`cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-[1.02] border border-gray-200 dark:border-gray-700 ${
        isPressed ? "scale-[0.98]" : ""
      }`}
      onClick={handleClick}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
    >
      <CardContent className="flex items-center justify-between p-4">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 truncate">
            {link.title}
          </h3>
        </div>
        <div className="flex items-center gap-2 text-gray-400">
          <ExternalLink className="w-4 h-4" />
          <ChevronRight className="w-4 h-4" />
        </div>
      </CardContent>
    </Card>
  );
};