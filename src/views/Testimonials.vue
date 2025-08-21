<template>
  <main>
    <!-- Hero Section -->
    <section class="relative h-[340px] md:h-[420px] mt-16 flex items-center justify-center overflow-hidden">
      <img
        src="/images/testimonialit.jpg"
        alt="Happy customers giving testimonials"
        class="absolute inset-0 w-full h-full object-fit object-center z-0"
      />
      <div class="absolute inset-0 bg-black/30 z-10"></div>
      
    </section>

    <section class=" my-20 relative">
    <div class="relative z-20 flex flex-col items-center justify-center text-center px-4 -mt-10">
        <h1 class="text-3xl md:text-4xl font-semibold text-gray-600 drop-shadow-lg mb-4">What Our Students Say</h1>
        <p class="text-lg md:text-xl text-geay-500 max-w-2xl drop-shadow-md">
          Real stories from real learners. Discover how SERA IT Training has helped students and professionals achieve their goals and transform their careers.
        </p>
      </div>
      <div class="container z-10 mx-auto">
       
        <div class="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[740px] overflow-hidden">
        
          <TestimonialsColumn :testimonials="firstColumn" :duration="15" />
          <TestimonialsColumn :testimonials="secondColumn" className="hidden md:block" :duration="19" />
          <TestimonialsColumn :testimonials="thirdColumn" className="hidden lg:block" :duration="17" />
          <TestimonialsColumn :testimonials="fourthColumn" className="hidden lg:block" :duration="17" />
        </div>
      </div>
    </section>
    <CtaSection />
  </main>
</template>

<script setup>
import CtaSection from "@/components/cta/cta.vue";
import TestimonialsColumn from "@/components/ui/TestimonialsColumn.vue";

// Use the testimonials data from the prompt, with Unsplash images
const testimonials = [
  {
    text: "This ERP revolutionized our operations, streamlining finance and inventory. The cloud-based platform keeps us productive, even remotely.",
    image: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=facearea&w=256&h=256&facepad=2",
    name: "Briana Patton",
    role: "Operations Manager",
  },
  {
    text: "Implementing this ERP was smooth and quick. The customizable, user-friendly interface made team training effortless.",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=facearea&w=256&h=256&facepad=2",
    name: "Bilal Ahmed",
    role: "IT Manager",
  },
  {
    text: "The support team is exceptional, guiding us through setup and providing ongoing assistance, ensuring our satisfaction.",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=facearea&w=256&h=256&facepad=2",
    name: "Saman Malik",
    role: "Customer Support Lead",
  },
  {
    text: "This ERP's seamless integration enhanced our business operations and efficiency. Highly recommend for its intuitive interface.",
    image: "https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=facearea&w=256&h=256&facepad=2",
    name: "Omar Raza",
    role: "CEO",
  },
  {
    text: "Its robust features and quick support have transformed our workflow, making us significantly more efficient.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&w=256&h=256&facepad=2",
    name: "Zainab Hussain",
    role: "Project Manager",
  },
  {
    text: "The smooth implementation exceeded expectations. It streamlined processes, improving overall business performance.",
    image: "https://images.unsplash.com/photo-1519340333755-c892b1e0b7a7?auto=format&fit=facearea&w=256&h=256&facepad=2",
    name: "Aliza Khan",
    role: "Business Analyst",
  },
  {
    text: "Our business functions improved with a user-friendly design and positive customer feedback.",
    image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=facearea&w=256&h=256&facepad=2",
    name: "Farhan Siddiqui",
    role: "Marketing Director",
  },
  {
    text: "They delivered a solution that exceeded expectations, understanding our needs and enhancing our operations.",
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=facearea&w=256&h=256&facepad=2",
    name: "Sana Sheikh",
    role: "Sales Manager",
  },
  {
    text: "Using this ERP, our online presence and conversions significantly improved, boosting business performance.",
    image: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=facearea&w=256&h=256&facepad=2",
    name: "Hassan Ali",
    role: "E-commerce Manager",
  },
  // Additional testimonials for full columns
  {
    text: "The training provided practical skills that I could apply immediately at work. Highly recommended!",
    image: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=facearea&w=256&h=256&facepad=2",
    name: "Priya Sharma",
    role: "Software Engineer",
  },
  {
    text: "A fantastic learning environment with supportive instructors. My confidence has grown tremendously.",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=facearea&w=256&h=256&facepad=2",
    name: "Rohit Singh",
    role: "Data Analyst",
  },
  {
    text: "The hands-on projects made all the difference. I landed a job right after completing the course!",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=facearea&w=256&h=256&facepad=2",
    name: "Meera Joshi",
    role: "UI/UX Designer",
  },
  {
    text: "Excellent curriculum and real-world examples. I feel ready for the next step in my career.",
    image: "https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=facearea&w=256&h=256&facepad=2",
    name: "Amit Patel",
    role: "Full Stack Developer",
  },
];

function getColumn(testimonials, start, count) {
  const result = [];
  for (let i = 0; i < count; i++) {
    result.push(testimonials[(start + i) % testimonials.length]);
  }
  return result;
}

const firstColumn = getColumn(testimonials, 0, 5);
const secondColumn = getColumn(testimonials, 5, 5);
const thirdColumn = getColumn(testimonials, 10, 5);
const fourthColumn = getColumn(testimonials, 15, 5);
</script>
