import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Star, BookOpen } from "lucide-react";
import { Link } from "wouter";

interface MentorCardProps {
  id: string;
  name: string;
  specialization: string;
  avatar: string;
  rating: number;
  reviewCount: number;
  courseCount: number;
  bio: string;
}

export default function MentorCard({
  id,
  name,
  specialization,
  avatar,
  rating,
  reviewCount,
  courseCount,
  bio,
}: MentorCardProps) {
  return (
    <Card className="text-center hover-elevate transition-all duration-300" data-testid={`card-mentor-${id}`}>
      <CardContent className="pt-8 pb-6 px-6">
        <Avatar className="h-32 w-32 mx-auto mb-4">
          <AvatarImage src={avatar} alt={name} />
          <AvatarFallback className="text-2xl">{name.charAt(0)}</AvatarFallback>
        </Avatar>

        <h3 className="text-xl font-semibold mb-1" data-testid={`text-mentor-name-${id}`}>
          {name}
        </h3>
        <p className="text-sm text-muted-foreground mb-3" data-testid={`text-mentor-specialization-${id}`}>
          {specialization}
        </p>

        <div className="flex items-center justify-center gap-1 mb-3">
          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
          <span className="font-medium" data-testid={`text-rating-${id}`}>{rating.toFixed(1)}</span>
          <span className="text-sm text-muted-foreground" data-testid={`text-review-count-${id}`}>
            ({reviewCount} avaliações)
          </span>
        </div>

        <div className="flex items-center justify-center gap-1 mb-4 text-sm text-muted-foreground">
          <BookOpen className="h-4 w-4" />
          <span data-testid={`text-course-count-${id}`}>{courseCount} Cursos</span>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-3 mb-6" data-testid={`text-bio-${id}`}>
          {bio}
        </p>
      </CardContent>

      <CardFooter className="px-6 pb-6">
        <Button variant="outline" className="w-full" asChild data-testid={`button-view-profile-${id}`}>
          <Link href={`/mentor/${id}`}>Ver Perfil</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
