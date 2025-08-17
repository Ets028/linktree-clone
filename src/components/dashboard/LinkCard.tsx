"use client";

import { useState } from "react";
import { Edit2, Trash2, ExternalLink, BarChart3, Calendar } from "lucide-react";
import { Link } from "@/types";
import { formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface LinkCardProps {
  link: Link;
  onEdit: (link: Link) => void;
  onDelete: (linkId: string) => void;
  isDeleting?: boolean;
}

export const LinkCard = ({ link, onEdit, onDelete, isDeleting }: LinkCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card
      className="group transition-all duration-200 hover:shadow-lg hover:scale-[1.02] border-l-4 border-l-accent"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg truncate text-gray-900 dark:text-gray-100">
              {link.title}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 truncate mt-1">
              {link.url}
            </p>
          </div>
          <Badge variant="secondary" className="ml-2">
            <BarChart3 className="w-3 h-3 mr-1" />
            {link.clicks}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="flex items-center text-xs text-gray-400 dark:text-gray-500">
          <Calendar className="w-3 h-3 mr-1" />
          Dibuat {formatDate(link.createdAt)}
        </div>
      </CardContent>

      <CardFooter className="pt-0 flex justify-between">
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(link)}
            className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-950"
          >
            <Edit2 className="w-4 h-4 mr-1" />
            Edit
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(link.id)}
            disabled={isDeleting}
            className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
          >
            <Trash2 className="w-4 h-4 mr-1" />
            Hapus
          </Button>
        </div>
        
        <Button
          asChild
          variant="ghost"
          size="sm"
          className={`transition-opacity ${isHovered ? 'opacity-100' : 'opacity-0'}`}
        >
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
};