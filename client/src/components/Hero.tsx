import { Button } from "@/components/ui/button";
import { ArrowRight, Users, BookOpen } from "lucide-react";
import heroImage from "@assets/generated_images/Hero_learning_collaboration_scene_de790d8c.png";

export default function Hero() {
  return (
    <section className="relative h-[500px] md:h-[600px] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Estudantes aprendendo juntos"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 h-full flex items-center">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6" data-testid="text-hero-title">
            Transforme Seu Futuro com Aprendizado Online
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8" data-testid="text-hero-subtitle">
            Aprenda com os melhores mentores do mercado. Cursos online de alta qualidade para impulsionar sua carreira.
          </p>
          
          <div className="flex flex-wrap gap-4 mb-8">
            <Button 
              size="lg" 
              variant="default" 
              className="backdrop-blur-md bg-primary/90 hover:bg-primary"
              data-testid="button-explore-courses"
            >
              Explorar Cursos
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="backdrop-blur-md bg-white/10 border-white/30 text-white hover:bg-white/20"
              data-testid="button-learn-more"
            >
              Saiba Mais
            </Button>
          </div>

          <div className="flex flex-wrap gap-8 text-white">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              <span className="text-sm font-medium" data-testid="text-students-count">50.000+ Alunos Ativos</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              <span className="text-sm font-medium" data-testid="text-courses-count">200+ Cursos Disponíveis</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
