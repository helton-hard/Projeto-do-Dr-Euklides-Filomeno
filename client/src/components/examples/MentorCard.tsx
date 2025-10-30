import MentorCard from "../MentorCard";
import mentorAvatar from "@assets/generated_images/Female_instructor_portrait_8941027c.png";

export default function MentorCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <MentorCard
        id="1"
        name="Ana Paula Santos"
        specialization="Desenvolvedora Full Stack"
        avatar={mentorAvatar}
        rating={4.9}
        reviewCount={342}
        courseCount={8}
        bio="Desenvolvedora com mais de 10 anos de experiência em criar soluções web escaláveis e modernas."
      />
    </div>
  );
}
