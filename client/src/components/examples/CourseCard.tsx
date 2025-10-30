import CourseCard from "../CourseCard";
import webDevThumbnail from "@assets/generated_images/Web_development_course_thumbnail_78d45495.png";
import mentorAvatar from "@assets/generated_images/Male_instructor_portrait_ae86b88e.png";

export default function CourseCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <CourseCard
        id="1"
        title="Desenvolvimento Web Completo"
        description="Aprenda a criar sites e aplicações web modernas do zero ao avançado"
        price="R$ 299,00"
        duration="40 horas"
        level="Intermediário"
        mentorName="Carlos Silva"
        mentorAvatar={mentorAvatar}
        thumbnail={webDevThumbnail}
        category="Tecnologia"
      />
    </div>
  );
}
