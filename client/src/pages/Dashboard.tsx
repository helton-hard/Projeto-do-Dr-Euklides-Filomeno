import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  BookOpen, Clock, Trophy, TrendingUp, LogOut, Settings, 
  Play, CheckCircle2, Lock 
} from "lucide-react";

import webDevThumbnail from "@assets/generated_images/Web_development_course_thumbnail_78d45495.png";
import marketingThumbnail from "@assets/generated_images/Digital_marketing_course_thumbnail_8751605a.png";
import dataScienceThumbnail from "@assets/generated_images/Data_science_course_thumbnail_c94d0f4e.png";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("meus-cursos");

  const handleLogout = () => {
    console.log("Logout clicked");
    setLocation("/");
  };

  const enrolledCourses = [
    {
      id: "1",
      title: "Desenvolvimento Web Full Stack",
      thumbnail: webDevThumbnail,
      progress: 45,
      totalLessons: 42,
      completedLessons: 19,
      lastAccessed: "Há 2 horas",
      nextLesson: "React Hooks Avançados",
    },
    {
      id: "2",
      title: "Marketing Digital Completo",
      thumbnail: marketingThumbnail,
      progress: 20,
      totalLessons: 30,
      completedLessons: 6,
      lastAccessed: "Há 1 dia",
      nextLesson: "Estratégias de SEO",
    },
  ];

  const recommendedCourses = [
    {
      id: "3",
      title: "Ciência de Dados e IA",
      thumbnail: dataScienceThumbnail,
      price: "R$ 349,00",
      level: "Avançado",
      duration: "50 horas",
    },
  ];

  const achievements = [
    { icon: Trophy, title: "Primeiro Curso", description: "Completou sua primeira aula", unlocked: true },
    { icon: TrendingUp, title: "Em Progresso", description: "Atingiu 25% de um curso", unlocked: true },
    { icon: BookOpen, title: "Dedicado", description: "7 dias consecutivos estudando", unlocked: false },
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="sticky top-0 z-50 border-b bg-background">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex h-16 items-center justify-between">
            <h1 className="text-xl font-bold text-primary" data-testid="text-dashboard-title">
              EduLearn
            </h1>
            
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" data-testid="button-settings">
                <Settings className="h-5 w-5" />
              </Button>
              <div className="flex items-center gap-3">
                <Avatar className="h-9 w-9">
                  <AvatarImage src="" alt="Usuário" />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <div className="hidden md:block">
                  <p className="text-sm font-medium" data-testid="text-user-name">Meu Perfil</p>
                  <p className="text-xs text-muted-foreground">Aluno</p>
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleLogout}
                data-testid="button-logout"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sair
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2" data-testid="text-welcome">
            Bem-vindo de volta!
          </h2>
          <p className="text-muted-foreground">
            Continue sua jornada de aprendizado
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Cursos Ativos</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-active-courses">
                {enrolledCourses.length}
              </div>
              <p className="text-xs text-muted-foreground">Em progresso</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Horas Estudadas</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-study-hours">24h</div>
              <p className="text-xs text-muted-foreground">Este mês</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Aulas Completas</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-completed-lessons">
                {enrolledCourses.reduce((acc, course) => acc + course.completedLessons, 0)}
              </div>
              <p className="text-xs text-muted-foreground">De {enrolledCourses.reduce((acc, course) => acc + course.totalLessons, 0)} totais</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Conquistas</CardTitle>
              <Trophy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-achievements">
                {achievements.filter(a => a.unlocked).length}
              </div>
              <p className="text-xs text-muted-foreground">De {achievements.length} disponíveis</p>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList>
            <TabsTrigger value="meus-cursos" data-testid="tab-my-courses">
              Meus Cursos
            </TabsTrigger>
            <TabsTrigger value="explorar" data-testid="tab-explore">
              Explorar
            </TabsTrigger>
            <TabsTrigger value="conquistas" data-testid="tab-achievements">
              Conquistas
            </TabsTrigger>
          </TabsList>

          <TabsContent value="meus-cursos" className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-4">Continue Aprendendo</h3>
              <div className="grid gap-6">
                {enrolledCourses.map((course) => (
                  <Card key={course.id} className="overflow-hidden" data-testid={`card-enrolled-course-${course.id}`}>
                    <div className="md:flex">
                      <div className="md:w-64 aspect-video md:aspect-auto overflow-hidden">
                        <img
                          src={course.thumbnail}
                          alt={course.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h4 className="text-lg font-semibold mb-1" data-testid={`text-course-title-${course.id}`}>
                              {course.title}
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              Último acesso: {course.lastAccessed}
                            </p>
                          </div>
                          <Badge variant="secondary" data-testid={`badge-progress-${course.id}`}>
                            {course.progress}% completo
                          </Badge>
                        </div>

                        <div className="mb-4">
                          <div className="flex items-center justify-between text-sm mb-2">
                            <span className="text-muted-foreground">Progresso</span>
                            <span className="font-medium">
                              {course.completedLessons} de {course.totalLessons} aulas
                            </span>
                          </div>
                          <Progress value={course.progress} className="h-2" />
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="text-sm">
                            <span className="text-muted-foreground">Próxima aula: </span>
                            <span className="font-medium">{course.nextLesson}</span>
                          </div>
                          <Button 
                            onClick={() => console.log(`Continue course ${course.id}`)}
                            data-testid={`button-continue-${course.id}`}
                          >
                            <Play className="h-4 w-4 mr-2" />
                            Continuar
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="explorar" className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-4">Cursos Recomendados</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendedCourses.map((course) => (
                  <Card key={course.id} className="overflow-hidden hover-elevate transition-all" data-testid={`card-recommended-${course.id}`}>
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardHeader>
                      <CardTitle className="text-lg">{course.title}</CardTitle>
                      <CardDescription>{course.level} • {course.duration}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex items-center justify-between">
                      <span className="text-xl font-bold text-primary">{course.price}</span>
                      <Button 
                        onClick={() => setLocation(`/curso/${course.id}`)}
                        data-testid={`button-view-course-${course.id}`}
                      >
                        Ver Curso
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="pt-6">
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => setLocation("/")}
                data-testid="button-browse-all"
              >
                Ver Todos os Cursos
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="conquistas" className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-4">Suas Conquistas</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {achievements.map((achievement, index) => {
                  const Icon = achievement.icon;
                  return (
                    <Card 
                      key={index} 
                      className={achievement.unlocked ? "" : "opacity-50"}
                      data-testid={`card-achievement-${index}`}
                    >
                      <CardContent className="pt-6">
                        <div className="flex items-start gap-4">
                          <div className={`rounded-full p-3 ${achievement.unlocked ? 'bg-primary/10' : 'bg-muted'}`}>
                            {achievement.unlocked ? (
                              <Icon className="h-6 w-6 text-primary" />
                            ) : (
                              <Lock className="h-6 w-6 text-muted-foreground" />
                            )}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">{achievement.title}</h4>
                            <p className="text-sm text-muted-foreground">{achievement.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
