<template>
  <main>
    <!-- Hero Slider Section -->
    <HeroSlider />
    

    <!-- Specializations Section -->
    <section class=" bg-white lg:px-32 ">
      
    <div class="lg:px-32 px-4 flex flex-row items-center gap-8">
        <div class="w-[35vw] ">
          <spline-viewer class="w-[100vw] h-[100vh] -ml-[42vw]"
              url="https://prod.spline.design/LwnhwOgLKM3ddiCb/scene.splinecode"
            ></spline-viewer>
        </div>
        <div class="">
          <div class="w-[50vw] -ml-[12vw]">
            <h2
                class="-mt-28 mb-10 text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#4fba32] to-[#3fa3e1]"
              >
                Our Core Expertise
              </h2>
            <div class="max-w-3xl">
              
              <p class="text-lg text-gray-800 font-medium text-ellipsis text-justify mb-6">
                Ready to make your mark in tech? We offer intensive, specialized training meticulously crafted for the most critical and in-demand areas of the tech industry. Our curriculum is constantly updated to reflect the latest trends, guaranteeing you acquire relevant, forward-thinking expertise. With our guidance, you'll be prepared to tackle real-world challenges and innovate in fields that are shaping tomorrow. This isn't just training; it's a launchpad for your tech career.
              </p>
            </div>
            <div class="flex flex-wrap gap-4">
              <div
                v-for="spec in specializations"
                :key="spec.name"
                class="spec-item border rounded-full px-5 py-3 flex items-center gap-3 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                style="background: linear-gradient(90deg, #1f2937 0%, #1f2937 100%);"
              >
                <i :class="spec.icon" class="text-xl text-blue-500"></i>
                <span class="font-medium text-white">#{{ spec.name }}</span>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </section>

    <!-- Abstract Curve SVG -->
    <div class=" -mt-52 mb-16 relative z-[99999]">
      <svg viewBox="0 0 1440 180" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full relative z-[9999]">
        <path
          d="M0,120 
             C240,200 480,40 720,120 
             C960,200 1200,40 1440,120 
             L1440,180 L0,180 Z"
          fill="url(#curveGradient)"
        />
        <defs>
          <linearGradient id="curveGradient" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop stop-color="#4fba32"/>
            <stop offset="1" stop-color="#3fa3e1"/>
          </linearGradient>
        </defs>
      </svg>
    </div>
    
    <!-- Courses Section -->
    <section id="courses" class="py-20 bg-gray-100 -mt-20 lg:px-32">
      <div class="container mx-auto px-4">
        <div class="text-center max-w-3xl mx-auto mb-16">
          <h2
            class="text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-[#4fba32] to-[#3fa3e1]"
          >
            Our Courses
          </h2>
          <p class="text-lg text-gray-600">
            As the
            <span class="seo-keyword"
              >leading IT training provider in Nepal</span
            >, we offer comprehensive courses tailored for beginners and
            professionals alike. Gain expertise in
            <span class="seo-keyword">full-stack development</span>,
            <span class="seo-keyword">data analytics</span>, and more.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <router-link
            v-for="course in courses.slice(0, 8)"
            :key="course.title"
            :to="course.link"
            class="group"
          >
            
              <CourseCard v-bind="course" />
            
          </router-link>
        </div>

        <div class="mt-16 text-center">
          <router-link to="/courses">
            <Button
              label="View All Courses"
              icon="pi pi-arrow-right"
              class="p-button-lg custom-get-started text-white py-3 px-6 bg-gradient-to-r from-[#4fba32] to-[#3fa3e1] hover:bg-gradient-to-l hover:from-[#3fa3e1] hover:to-[#4fba32] focus:ring-4 focus:ring-green-300 transition-all duration-300 transform hover:scale-105"
            />
          </router-link>
        </div>
      </div>
    </section>

    <!-- Why Section -->
    <section id="why" class="py-20 bg-gradient-to-br from-[#e7eff5] via-[#d7ece3] to-[#e2edf5] font-Barlow px-4 md:px-16 lg:px-32">
      <div class="container mx-auto px-4">
        <div
          class="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center"
        >
          <!-- Content Section -->
          <div class="space-y-8">
            <h2
              class="text-4xl font-bold leading-tight bg-clip-text text-transparent bg-gradient-to-r from-[#4fba32] to-[#3fa3e1]"
            >
              Why <span class="sera-digital">SERA IT Training?</span>
            </h2>

            <p class="text-xl text-gray-600">
              At <span class="sera-digital font-medium">SERA IT Training</span>,
              we provide hands-on learning experiences that empower our students
              to excel in the fast-evolving IT industry.
            </p>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
              <div
                v-for="(point, idx) in whyPoints"
                :key="idx"
                class="group relative rounded-2xl p-6 flex flex-col items-center text-center bg-white/30 backdrop-blur-md border border-transparent shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl unique-glass-card"
              >
                <!-- Animated Gradient Border -->
                <!-- <div class="absolute inset-0 rounded-2xl pointer-events-none unique-animated-border"></div> -->
                <!-- Floating Icon -->
                <!-- <span class="absolute -top-7 left-1/2 -translate-x-1/2 z-10 inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-[#4fba32] to-[#3fa3e1] shadow-lg border-4 border-white group-hover:scale-110 transition-transform duration-300"> -->
                  <!-- <i class="pi pi-check text-white text-2xl"></i> -->
                <!-- </span> -->
                <div class="pt-10 pb-2 flex-1 flex flex-col">
                  <h3 class="font-semibold text-xl mb-2 text-gray-900">{{ point.title }}</h3>
                  <p class="text-gray-700 text-base">{{ point.desc }}</p>
                </div>
              </div>
            </div>

            <div class="pt-6">
              <router-link to="/contact-us">
                <Button
                  label="Join Us Now!"
                  icon="pi pi-arrow-right"
                  class="p-button-lg custom-get-started text-white py-3 px-6 bg-gradient-to-r from-[#4fba32] to-[#3fa3e1] hover:bg-gradient-to-l hover:from-[#3fa3e1] hover:to-[#4fba32] focus:ring-4 focus:ring-green-300 transition-all duration-300 transform hover:scale-105"
                />
              </router-link>
            </div>
          </div>

          <!-- Image Section -->
          <div class="relative">
            <div 
              ref="whyImageRef"
              class="relative z-10 rounded-2xl overflow-hidden shadow-2xl"
              @mousemove="handleWhyImageMove"
              @mouseenter="handleWhyImageEnter"
              @mouseleave="handleWhyImageLeave"
              style="will-change: transform;"
            >
              <img
                src="/images/developer.webp"
                alt="Our team working on practical IT training solutions"
                class="w-full h-auto"
                loading="lazy"
              />
            </div>
            <!-- Decorative Elements -->
            <div
              class="absolute -top-8 -right-8 w-32 h-32 bg-[#4fba32]/10 rounded-full blur-2xl"
            ></div>
            <div
              class="absolute -bottom-8 -left-8 w-32 h-32 bg-[#3fa3e1]/10 rounded-full blur-2xl"
            ></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Call to Action Section -->
    <CtaSection />

    <!-- BackToTop Component -->
    <BackToTop />
  </main>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { gsap } from "gsap";
import HeroSlider from "@/components/shared/HeroSlider.vue";
import CourseCard from "@/components/courses/CourseCard.vue";
import { courses } from "@/data/courses";
import CtaSection from "@/components/cta/cta.vue";
import BackToTop from "@/components/scroll/ScrollButton.vue";

const heroSection = ref(null);
const whyImageRef = ref(null);
const specializations = ref([
  { name: 'Web Development', icon: 'pi pi-code' },
  { name: 'UI/UX Design', icon: 'pi pi-palette' },
  { name: 'Mobile Development', icon: 'pi pi-mobile' },
  { name: 'Digital Marketing', icon: 'pi pi-megaphone' },
  { name: 'Cybersecurity', icon: 'pi pi-shield' },
  { name: 'Artificial Intelligence', icon: 'pi pi-bolt' },
  { name: 'Data Science', icon: 'pi pi-chart-bar' },
]);

const whyPoints = [
  {
    title: 'Industry-Expert Instructors',
    desc: "Learn directly from professionals with real-world experience.",
  },
  {
    title: 'Job-Oriented Training',
    desc: "Courses designed to meet the demands of today's job market.",
  },
  {
    title: 'Comprehensive Curriculum',
    desc: 'Master cutting-edge skills in web development, data science, and digital marketing.',
  },
  // ...add more points as needed
];

function handleWhyImageMove(e) {
  const card = whyImageRef.value;
  if (!card) return;
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;
  const rotateX = ((y - centerY) / 15).toFixed(2);
  const rotateY = ((x - centerX) / 15).toFixed(2);
  card.style.transform = `perspective(1000px) rotateX(${-rotateX}deg) rotateY(${rotateY}deg)`;
}

function handleWhyImageEnter() {
  const card = whyImageRef.value;
  if (card) {
    card.style.transition = 'transform 0.1s';
  }
}

function handleWhyImageLeave() {
  const card = whyImageRef.value;
  if (card) {
    card.style.transition = 'transform 0.5s';
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
  }
}

onMounted(() => {
  const splineScriptId = 'spline-viewer-script';
  if (!document.getElementById(splineScriptId)) {
    const script = document.createElement('script');
    script.id = splineScriptId;
    script.type = 'module';
    script.src = 'https://unpkg.com/@splinetool/viewer@1.10.16/build/spline-viewer.js';
    document.head.appendChild(script);
  }
  
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  gsap.set(".hero-content", { autoAlpha: 0, y: 30 });
  gsap.set(".hero-image", { autoAlpha: 0, scale: 0.8 });
  gsap.set(".spec-item", { scale: 0.95, y: 8 });

  tl.to(heroSection.value, {
    backgroundColor: "#1f2937",
    duration: 1,
  })
  .to(".hero-content", {
    autoAlpha: 1,
    y: 0,
    stagger: 0.2,
    duration: 1,
  }, "-=0.5")
  .to(".hero-image", {
    autoAlpha: 1,
    scale: 1,
    duration: 1.2,
  }, "-=0.8");

  // Animate each .spec-item independently with popup effect and different timing
  const specItems = document.querySelectorAll('.spec-item');
  specItems.forEach((el, i) => {
    gsap.fromTo(
      el,
      { scale: 0.95, y: 8 },
      {
        scale: 1,
        y: 0,
        duration: 0.5,
        ease: "back.out(2)",
        delay: 0.5 + i * 0.3,
        repeat: -1,
        yoyo: true,
        repeatDelay: 1 + i * 0.1
      }
    );
  });
});
</script>

<style scoped>
.navbar-offset {
  padding-top: 80px;
}

@media (min-width: 768px) {
  .navbar-offset {
    padding-top: 0;
  }
}

@keyframes gradientShiftReverse {
  0% {
    background-position: 100% 50%;
  }
  50% {
    background-position: 0% 50%;
  }
  100% {
    background-position: 100% 50%;
  }
}

@keyframes float {
  0% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20px);
  }
  100% {
    transform: translateY(0);
  }
}

.animate-gradient {
  background-size: 200% 200%;
  animation: gradientShiftReverse 3s ease infinite;
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}

.animate-float-delayed {
  animation: float 6s ease-in-out infinite;
  animation-delay: 3s;
}

:deep(.p-button.p-button-icon-only) {
  width: 3rem;
  height: 3rem;
}

:deep(.custom-get-started) {
  border: none;
}

:deep(.custom-get-started:hover) {
  border: none;
}

:deep(.p-button .p-button-icon) {
  margin-left: 0.5rem;
}

.unique-glass-card {
  background: rgba(255,255,255,0.25);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.10);
  border-radius: 1.5rem;
  border: 1.5px solid rgba(255,255,255,0.18);
  overflow: hidden;
  position: relative;
}
.unique-animated-border {
  border-radius: 1.5rem;
  border: 2.5px solid;
  border-image: linear-gradient(120deg, #4fba32, #3fa3e1, #4fba32 90%) 1;
  animation: borderMove 3s linear infinite;
  z-index: 1;
}
@keyframes borderMove {
  0% { border-image-source: linear-gradient(120deg, #4fba32, #3fa3e1, #4fba32 90%);}
  50% { border-image-source: linear-gradient(240deg, #3fa3e1, #4fba32, #3fa3e1 90%);}
  100% { border-image-source: linear-gradient(120deg, #4fba32, #3fa3e1, #4fba32 90%);}
}
</style>
