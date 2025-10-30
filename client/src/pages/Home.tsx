import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategoryFilter from "@/components/CategoryFilter";
import CourseCard from "@/components/CourseCard";
import MentorCard from "@/components/MentorCard";
import Footer from "@/components/Footer";

import webDevThumbnail from "@assets/generated_images/Web_development_course_thumbnail_78d45495.png";
import marketingThumbnail from "@assets/generated_images/Digital_marketing_course_thumbnail_8751605a.png";
import dataScienceThumbnail from "@assets/generated_images/Data_science_course_thumbnail_c94d0f4e.png";
import designThumbnail from "@assets/generated_images/Graphic_design_course_thumbnail_67aaebce.png";
import businessThumbnail from "@assets/generated_images/Business_course_thumbnail_2d2f7610.png";

import mentor1 from "@assets/generated_images/Female_instructor_portrait_8941027c.png";
import mentor2 from "@assets/generated_images/Male_instructor_portrait_ae86b88e.png";
import mentor3 from "@assets/generated_images/Male_instructor_with_glasses_7c7fa6dc.png";
import mentor4 from "@assets/generated_images/Young_female_instructor_portrait_3aa5169e.png";

const featuredCourses = [
  {
    id: "1",
    title: "Desenvolvimento Web Full Stack",
    description: "Aprenda a criar aplicações web completas do zero ao avançado com React, Node.js e muito mais",
    price: "R$ 299,00",
    duration: "40 horas",
    level: "Intermediário" as const,
    mentorName: "Carlos Silva",
    mentorAvatar: mentor2,
    thumbnail: webDevThumbnail,
    category: "Tecnologia",
  },
  {
    id: "2",
    title: "Marketing Digital Completo",
    description: "Domine estratégias de marketing digital, SEO, mídias sociais e analytics para impulsionar seu negócio",
    price: "R$ 249,00",
    duration: "30 horas",
    level: "Iniciante" as const,
    mentorName: "Ana Paula Santos",
    mentorAvatar: mentor1,
    thumbnail: marketingThumbnail,
    category: "Marketing",
  },
];

const allCourses = [
  ...featuredCourses,
  {
    id: "3",
    title: "Ciência de Dados e IA",
    description: "Explore o mundo dos dados, machine learning e inteligência artificial com Python",
    price: "R$ 349,00",
    duration: "50 horas",
    level: "Avançado" as const,
    mentorName: "Roberto Mendes",
    mentorAvatar: mentor3,
    thumbnail: dataScienceThumbnail,
    category: "Tecnologia",
  },
  {
    id: "4",
    title: "Design Gráfico Profissional",
    description: "Crie designs incríveis com Adobe Creative Suite e desenvolva seu portfólio profissional",
    price: "R$ 279,00",
    duration: "35 horas",
    level: "Intermediário" as const,
    mentorName: "Juliana Costa",
    mentorAvatar: mentor4,
    thumbnail: designThumbnail,
    category: "Design",
  },
  {
    id: "5",
    title: "Empreendedorismo e Gestão",
    description: "Aprenda a criar e gerenciar seu próprio negócio com estratégias comprovadas",
    price: "R$ 229,00",
    duration: "25 horas",
    level: "Iniciante" as const,
    mentorName: "Carlos Silva",
    mentorAvatar: mentor2,
    thumbnail: businessThumbnail,
    category: "Negócios",
  },
  {
    id: "6",
    title: "UX/UI Design Avançado",
    description: "Crie experiências digitais excepcionais com design thinking e prototipagem",
    price: "R$ 299,00",
    duration: "40 horas",
    level: "Avançado" as const,
    mentorName: "Ana Paula Santos",
    mentorAvatar: mentor1,
    thumbnail: designThumbnail,
    category: "Design",
  },
];

const topMentors = [
  {
    id: "1",
    name: "Ana Paula Santos",
    specialization: "Desenvolvedora Full Stack",
    avatar: mentor1,
    rating: 4.9,
    reviewCount: 342,
    courseCount: 8,
    bio: "Desenvolvedora com mais de 10 anos de experiência em criar soluções web escaláveis e modernas.",
  },
  {
    id: "2",
    name: "Carlos Silva",
    specialization: "Especialista em Marketing Digital",
    avatar: mentor2,
    rating: 4.8,
    reviewCount: 289,
    courseCount: 6,
    bio: "Profissional certificado em marketing digital com cases de sucesso em empresas nacionais e internacionais.",
  },
  {
    id: "3",
    name: "Roberto Mendes",
    specialization: "Cientista de Dados",
    avatar: mentor3,
    rating: 4.9,
    reviewCount: 412,
    courseCount: 5,
    bio: "PhD em Ciência da Computação, especialista em machine learning e análise de dados complexos.",
  },
  {
    id: "4",
    name: "Juliana Costa",
    specialization: "Designer UX/UI",
    avatar: mentor4,
    rating: 4.7,
    reviewCount: 256,
    courseCount: 7,
    bio: "Designer premiada com experiência em startups e grandes empresas de tecnologia.",
  },
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("todos");

  const filteredCourses = selectedCategory === "todos" 
    ? allCourses 
    : allCourses.filter(course => 
        course.category?.toLowerCase() === selectedCategory
      );

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Hero />

      <main className="flex-1">
        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-featured-title">
                Cursos em Destaque
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Descubra os cursos mais populares e comece sua jornada de aprendizado hoje
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredCourses.map((course) => (
                <CourseCard key={course.id} {...course} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-mentors-title">
                Conheça Nossos Mentores
              </h2>
              <p className="text-lg text-muted-foreground">
                Aprenda com profissionais experientes e reconhecidos no mercado
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {topMentors.map((mentor) => (
                <MentorCard key={mentor.id} {...mentor} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-all-courses-title">
                Todos os Cursos
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Explore nossa biblioteca completa de cursos
              </p>
              
              <CategoryFilter 
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <CourseCard key={course.id} {...course} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
