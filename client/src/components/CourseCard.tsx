import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Clock, Signal } from "lucide-react";
import { Link } from "wouter";

interface CourseCardProps {
  id: string;
  title: string;
  description: string;
  price: string;
  duration: string;
  level: "Iniciante" | "Intermediário" | "Avançado";
  mentorName: string;
  mentorAvatar: string;
  thumbnail: string;
  category?: string;
}

export default function CourseCard({
  id,
  title,
  description,
  price,
  duration,
  level,
  mentorName,
  mentorAvatar,
  thumbnail,
  category,
}: CourseCardProps) {
  const getLevelColor = (level: string) => {
    switch (level) {
      case "Iniciante":
        return "bg-green-500/10 text-green-700 dark:text-green-400";
      case "Intermediário":
        return "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400";
      case "Avançado":
        return "bg-red-500/10 text-red-700 dark:text-red-400";
      default:
        return "";
    }
  };

  return (
    <Card className="overflow-hidden hover-elevate transition-all duration-300" data-testid={`card-course-${id}`}>
      <div className="relative aspect-video overflow-hidden">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover"
          data-testid={`img-course-thumbnail-${id}`}
        />
        {category && (
          <Badge className="absolute top-3 left-3" data-testid={`badge-category-${id}`}>
            {category}
          </Badge>
        )}
      </div>

      <CardHeader className="space-y-3 p-6">
        <h3 className="text-xl font-semibold line-clamp-2" data-testid={`text-course-title-${id}`}>
          {title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2" data-testid={`text-course-description-${id}`}>
          {description}
        </p>
      </CardHeader>

      <CardContent className="px-6 pb-4">
        <div className="flex items-center gap-2 mb-4">
          <Avatar className="h-8 w-8">
            <AvatarImage src={mentorAvatar} alt={mentorName} />
            <AvatarFallback>{mentorName.charAt(0)}</AvatarFallback>
          </Avatar>
          <span className="text-sm font-medium" data-testid={`text-mentor-name-${id}`}>{mentorName}</span>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span data-testid={`text-duration-${id}`}>{duration}</span>
          </div>
          <Badge variant="secondary" className={`text-xs ${getLevelColor(level)}`} data-testid={`badge-level-${id}`}>
            <Signal className="h-3 w-3 mr-1" />
            {level}
          </Badge>
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between gap-4 p-6 pt-0">
        <div>
          <span className="text-2xl font-bold text-primary" data-testid={`text-price-${id}`}>{price}</span>
        </div>
        <Button asChild data-testid={`button-view-details-${id}`}>
          <Link href={`/curso/${id}`}>Ver Detalhes</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
