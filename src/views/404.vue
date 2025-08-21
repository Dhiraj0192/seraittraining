<template>
  <main>
    <!-- Page Header -->
    <PageHeader
      title="404 Not Found"
      description="Oops! The page you're looking for doesn't exist."
    />

    <!-- 404 Section -->
    <section
      class="py-5 bg-gray-50 flex flex-col items-center text-center font-Barlow"
    >
      <!-- 404 GIF -->
      <img
        src="/images/404.gif"
        alt="404 Error Gif"
        class="mb-8 max-w-[50%] sm:max-w-[25%] md:max-w-[30%]"
      />

      <p class="text-lg text-gray-600 mb-6">
        We couldn’t find the page you were looking for. It may have been
        removed, renamed, or is temporarily unavailable. If you're looking for
        some courses, check out our
        <router-link
          to="/courses"
          class="text-[#4fba32] font-semibold hover:underline"
          >Our Courses</router-link
        >.
      </p>
      <router-link to="/">
        <button
          class="p-button-lg custom-get-started text-white py-3 px-6 bg-gradient-to-r from-[#4fba32] to-[#3fa3e1] hover:bg-gradient-to-l hover:from-[#3fa3e1] hover:to-[#4fba32] focus:ring-4 focus:ring-green-300 transition-all duration-300 transform hover:scale-105"
        >
          Go Back to Homepage
        </button>
      </router-link>
    </section>

    <!-- CTA Section -->
    <CtaSection />
  </main>
</template>

<script setup>
import PageHeader from "@/components/shared/PageHeader.vue";
import CtaSection from "@/components/cta/cta.vue";
</script>
