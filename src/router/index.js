import { createRouter, createWebHistory } from "vue-router";
import Home from "@/views/Home.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "Home",
      component: Home,
    },
    {
      path: "/courses",
      name: "Courses",
      component: () => import("@/views/Courses.vue"),
    },
    {
      path: "/courses/:courseTitle",
      name: "SingleCourse",
      component: () => import("@/views/SingleCourse.vue"),
    },
    {
      path: "/contact-us",
      name: "Contact",
      component: () => import("@/views/Contact.vue"),
    },
    {
      path: "/terms-and-conditions",
      name: "TermsAndConditions",
      component: () => import("@/views/TermsAndConditions.vue"),
    },
    {
      path: "/privacy-policy",
      name: "PrivacyPolicy",
      component: () => import("@/views/PrivacyPolicy.vue"),
    },
    {
      path: "/cookie-policy",
      name: "CookiePolicy",
      component: () => import("@/views/CookiePolicy.vue"),
    },
    {
      path: "/testimonials",
      name: "Testimonials",
      component: () => import("@/views/Testimonials.vue"),
    },
    {
      path: "/take-exam",
      name: "TakeExam",
      component: () => import("@/views/TakeExam.vue"),
      props: route => ({ 
        course: route.query.course,
        level: route.query.level
      })
    },
    {
      path: "/exam-selection",
      name: "ExamSelection",
      component: () => import("@/views/ExamSelection.vue"),
      props: route => ({ 
        course: route.query.course,
        level: route.query.level
      })
    },
    {
      path: "/quiz-exam",
      name: "QuizExam",
      component: () => import("@/views/QuizExam.vue"),
      props: route => ({ 
        course: route.query.course,
        level: route.query.level
      })
    },
    {
      path: "/typing-exam",
      name: "TypingExam",
      component: () => import("@/views/TypingExam.vue"),
      props: route => ({ 
        course: route.query.course,
        level: route.query.level
      })
    },
    {
      path: "/combined-exam",
      name: "CombinedExam",
      component: () => import("@/views/CombinedExam.vue"),
      props: route => ({ 
        course: route.query.course,
        level: route.query.level
      })
    },
    {
      path: "/:pathMatch(.*)*",
      name: "NotFound",
      component: () => import("@/views/404.vue"),
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    }
    if (to.hash) {
      return {
        el: to.hash,
        behavior: "smooth",
      };
    }
    return { top: 0 };
  },
});

export default router;
