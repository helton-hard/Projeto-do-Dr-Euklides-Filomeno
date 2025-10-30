import { useRoute } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { 
  Clock, Signal, Users, BookOpen, CheckCircle2, 
  ShoppingCart, Star, Calendar 
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import webDevThumbnail from "@assets/generated_images/Web_development_course_thumbnail_78d45495.png";
import mentorAvatar from "@assets/generated_images/Male_instructor_portrait_ae86b88e.png";

export default function CourseDetail() {
  const [, params] = useRoute("/curso/:id");

  const course = {
    id: params?.id || "1",
    title: "Desenvolvimento Web Full Stack",
    description: "Aprenda a criar aplicações web completas do zero ao avançado com React, Node.js e muito mais. Este curso abrangente cobre desde os fundamentos até técnicas avançadas de desenvolvimento.",
    price: "R$ 299,00",
    duration: "40 horas",
    level: "Intermediário",
    mentorName: "Carlos Silva",
    mentorAvatar: mentorAvatar,
    thumbnail: webDevThumbnail,
    rating: 4.8,
    reviewCount: 324,
    studentCount: 2840,
    lastUpdated: "Janeiro 2025",
  };

  const includes = [
    "40 horas de vídeo sob demanda",
    "15 artigos complementares",
    "8 recursos para download",
    "Acesso vitalício",
    "Certificado de conclusão",
    "Acesso em mobile e TV",
  ];

  const curriculum = [
    {
      title: "Introdução ao Desenvolvimento Web",
      lessons: [
        "O que é Desenvolvimento Web",
        "Configurando seu ambiente",
        "HTML e CSS básico",
        "Primeiro projeto prático",
      ],
    },
    {
      title: "JavaScript Moderno",
      lessons: [
        "Fundamentos do JavaScript",
        "ES6+ e recursos modernos",
        "Programação assíncrona",
        "Trabalhando com APIs",
      ],
    },
    {
      title: "React e Frontend",
      lessons: [
        "Introdução ao React",
        "Componentes e Props",
        "State e Hooks",
        "Projeto: Aplicação completa",
      ],
    },
    {
      title: "Backend com Node.js",
      lessons: [
        "Configurando Node.js",
        "Express e APIs REST",
        "Banco de dados",
        "Autenticação e segurança",
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="relative h-[400px] overflow-hidden bg-gradient-to-r from-primary/10 to-primary/5">
          <div className="mx-auto max-w-7xl px-6 h-full flex items-center">
            <div className="w-full lg:w-2/3">
              <Badge className="mb-4" data-testid="badge-category">Tecnologia</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-course-title">
                {course.title}
              </h1>
              <p className="text-lg text-muted-foreground mb-6" data-testid="text-course-description">
                {course.description}
              </p>
              
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium" data-testid="text-rating">{course.rating}</span>
                  <span className="text-muted-foreground">({course.reviewCount} avaliações)</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Users className="h-5 w-5" />
                  <span data-testid="text-student-count">{course.studentCount.toLocaleString()} alunos</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={course.mentorAvatar} alt={course.mentorName} />
                  <AvatarFallback>{course.mentorName.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm text-muted-foreground">Mentor</p>
                  <p className="font-medium" data-testid="text-mentor-name">{course.mentorName}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <section>
                <h2 className="text-2xl font-bold mb-4">O que você vai aprender</h2>
                <div className="grid md:grid-cols-2 gap-3">
                  {[
                    "Criar aplicações web modernas",
                    "Dominar React e hooks",
                    "Desenvolver APIs com Node.js",
                    "Trabalhar com bancos de dados",
                    "Implementar autenticação",
                    "Deploy de aplicações",
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Conteúdo do Curso</h2>
                <Accordion type="single" collapsible className="w-full">
                  {curriculum.map((section, index) => (
                    <AccordionItem key={index} value={`section-${index}`}>
                      <AccordionTrigger data-testid={`accordion-section-${index}`}>
                        <div className="flex items-center gap-3">
                          <BookOpen className="h-5 w-5" />
                          <span className="font-medium">{section.title}</span>
                          <Badge variant="secondary" className="ml-auto mr-2">
                            {section.lessons.length} aulas
                          </Badge>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <ul className="space-y-2 pl-8">
                          {section.lessons.map((lesson, lessonIndex) => (
                            <li key={lessonIndex} className="flex items-center gap-2 text-muted-foreground">
                              <CheckCircle2 className="h-4 w-4" />
                              {lesson}
                            </li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-4">Sobre o Mentor</h2>
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-20 w-20">
                        <AvatarImage src={course.mentorAvatar} alt={course.mentorName} />
                        <AvatarFallback className="text-xl">{course.mentorName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-1">{course.mentorName}</h3>
                        <p className="text-muted-foreground mb-3">Desenvolvedor Full Stack</p>
                        <p className="text-sm">
                          Profissional com mais de 10 anos de experiência em desenvolvimento web. 
                          Trabalhou em diversas empresas de tecnologia e agora dedica seu tempo a 
                          ensinar e compartilhar conhecimento com novos desenvolvedores.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </section>
            </div>

            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <div className="aspect-video overflow-hidden rounded-t-lg">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <CardHeader className="space-y-4">
                  <div>
                    <p className="text-3xl font-bold text-primary" data-testid="text-price">
                      {course.price}
                    </p>
                  </div>

                  <Button 
                    size="lg" 
                    className="w-full gap-2"
                    onClick={() => console.log("Add to cart clicked")}
                    data-testid="button-buy-course"
                  >
                    <ShoppingCart className="h-5 w-5" />
                    Comprar Agora
                  </Button>

                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="w-full"
                    onClick={() => console.log("Add to wishlist clicked")}
                    data-testid="button-add-wishlist"
                  >
                    Adicionar à Lista de Desejos
                  </Button>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <h4 className="font-semibold">Este curso inclui:</h4>
                    {includes.map((item, index) => (
                      <div key={index} className="flex items-start gap-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span><strong>Duração:</strong> {course.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Signal className="h-4 w-4 text-muted-foreground" />
                      <span><strong>Nível:</strong> {course.level}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span><strong>Atualizado:</strong> {course.lastUpdated}</span>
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
