import { useRoute } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CourseCard from "@/components/CourseCard";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Star, BookOpen, Users, Award } from "lucide-react";

import mentorAvatar from "@assets/generated_images/Male_instructor_portrait_ae86b88e.png";
import webDevThumbnail from "@assets/generated_images/Web_development_course_thumbnail_78d45495.png";
import businessThumbnail from "@assets/generated_images/Business_course_thumbnail_2d2f7610.png";

export default function MentorProfile() {
  const [, params] = useRoute("/mentor/:id");

  const mentor = {
    id: params?.id || "1",
    name: "Carlos Silva",
    specialization: "Desenvolvedor Full Stack & Instrutor",
    avatar: mentorAvatar,
    rating: 4.8,
    reviewCount: 289,
    courseCount: 6,
    studentCount: 12450,
    bio: "Profissional com mais de 10 anos de experiência em desenvolvimento web e mobile. Apaixonado por ensinar e compartilhar conhecimento, já formou milhares de desenvolvedores que hoje atuam no mercado de tecnologia.",
    expertise: ["JavaScript", "React", "Node.js", "TypeScript", "MongoDB"],
    achievements: [
      "Certificação AWS Solutions Architect",
      "Google Cloud Professional",
      "10+ anos de experiência",
      "Top Instrutor 2024",
    ],
  };

  const mentorCourses = [
    {
      id: "1",
      title: "Desenvolvimento Web Full Stack",
      description: "Aprenda a criar aplicações web completas do zero ao avançado",
      price: "R$ 299,00",
      duration: "40 horas",
      level: "Intermediário" as const,
      mentorName: mentor.name,
      mentorAvatar: mentor.avatar,
      thumbnail: webDevThumbnail,
      category: "Tecnologia",
    },
    {
      id: "5",
      title: "Empreendedorismo e Gestão",
      description: "Aprenda a criar e gerenciar seu próprio negócio",
      price: "R$ 229,00",
      duration: "25 horas",
      level: "Iniciante" as const,
      mentorName: mentor.name,
      mentorAvatar: mentor.avatar,
      thumbnail: businessThumbnail,
      category: "Negócios",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="bg-gradient-to-r from-primary/10 to-primary/5 py-16">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <Avatar className="h-40 w-40">
                <AvatarImage src={mentor.avatar} alt={mentor.name} />
                <AvatarFallback className="text-4xl">{mentor.name.charAt(0)}</AvatarFallback>
              </Avatar>

              <div className="flex-1">
                <h1 className="text-4xl font-bold mb-2" data-testid="text-mentor-name">
                  {mentor.name}
                </h1>
                <p className="text-xl text-muted-foreground mb-6" data-testid="text-specialization">
                  {mentor.specialization}
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      <span className="text-2xl font-bold" data-testid="text-rating">
                        {mentor.rating}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {mentor.reviewCount} avaliações
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      <Users className="h-5 w-5 text-primary" />
                      <span className="text-2xl font-bold" data-testid="text-students">
                        {mentor.studentCount.toLocaleString()}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">Alunos</p>
                  </div>

                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      <BookOpen className="h-5 w-5 text-primary" />
                      <span className="text-2xl font-bold" data-testid="text-courses">
                        {mentor.courseCount}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">Cursos</p>
                  </div>

                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      <Award className="h-5 w-5 text-primary" />
                      <span className="text-2xl font-bold">Top</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Instrutor</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {mentor.expertise.map((skill, index) => (
                    <Badge key={index} variant="secondary" data-testid={`badge-skill-${index}`}>
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <section>
                <h2 className="text-2xl font-bold mb-4">Sobre</h2>
                <p className="text-muted-foreground leading-relaxed" data-testid="text-bio">
                  {mentor.bio}
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-6">Cursos de {mentor.name}</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {mentorCourses.map((course) => (
                    <CourseCard key={course.id} {...course} />
                  ))}
                </div>
              </section>
            </div>

            <div className="lg:col-span-1">
              <Card>
                <CardContent className="pt-6 space-y-6">
                  <div>
                    <h3 className="font-semibold mb-4">Conquistas</h3>
                    <div className="space-y-3">
                      {mentor.achievements.map((achievement, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <Award className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{achievement}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t">
                    <h3 className="font-semibold mb-4">Especialidades</h3>
                    <div className="flex flex-wrap gap-2">
                      {mentor.expertise.map((skill, index) => (
                        <Badge key={index} variant="outline">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
