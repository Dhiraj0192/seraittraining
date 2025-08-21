<template>
  <main>
    <PageHeader :title="course.title" :description="course.description" />

    <section class="py-12">
      <div class="container mx-auto px-4">
        <h2 class="text-3xl font-bold mb-4">Course Details</h2>
        <p class="text-gray-600 mb-4">{{ course.details }}</p>

        <div class="mt-6">
          <h3 class="text-xl font-semibold mb-2">Price: {{ course.price }}</h3>
          <a
            :href="course.curriculum"
            target="_blank"
            class="text-blue-500 underline"
          >
            Download Course Curriculum (PDF)
          </a>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import PageHeader from "@/components/shared/PageHeader.vue";
import { courses } from "@/data/courses";
import { useRoute } from "vue-router";

const route = useRoute();
const course = courses.find((c) => c.link === route.path) || {};
</script>
