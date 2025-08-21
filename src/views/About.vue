<template>
  <main>
    <PageHeader
      title="About Us"
      description="Discover the story of SERA Digital Hub, Nepal's premier IT and digital marketing company. Empowering businesses with innovative software solutions, IT training, and cutting-edge technology services."
    />

    <!-- Our Story Section -->
    <section class="py-16 bg-white font-Barlow">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 class="text-3xl font-bold mb-6">
              Our Story: Innovating Nepal's Digital Future
            </h2>
            <p class="text-gray-600 mb-4">
              <span class="sera-digital">SERA Digital Hub</span>, a trusted
              subsidiary of
              <strong
                ><span class="sera-digital"
                  >Sagarmatha Education & Research Academy</span
                ></strong
              >
              (<span class="sera-digital">SERA</span>), was established in 2007.
              Strategically located at Sorhakhutte Chowk, Kathmandu, we are
              proud to be Nepal's leading IT company offering digital solutions
              that drive business growth.
            </p>
            <p class="text-gray-600 mb-6">
              Our mission is to empower individuals and businesses in Nepal with
              top-tier IT training, advanced software development services, and
              data-driven digital marketing strategies. We specialize in a range
              of cutting-edge services, including web development, AI
              integration, and SEO solutions to meet the ever-evolving needs of
              the digital world.
            </p>
            <p class="text-gray-600 mb-6">
              At <span class="sera-digital">SERA Digital Hub</span>, we’re
              committed to building a community of tech leaders who are ready to
              shape Nepal's digital transformation. We collaborate with leading
              academic institutions and businesses, bridging the gap between
              local talent and global technological advancements.
            </p>
            <div class="grid grid-cols-2 gap-8">
              <div v-for="stat in stats" :key="stat.label" class="text-center">
                <div class="text-4xl font-bold text-[#4fba32] mb-2">
                  {{ stat.value }}
                </div>
                <div class="text-gray-600">{{ stat.label }}</div>
              </div>
            </div>
          </div>
          <div class="relative">
            <img
              src="/images/frontdesk.webp"
              alt="SERA Digital Hub Team Collaboration"
              class="rounded-lg shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Our Mission and Vision Section -->
    <section class="py-16 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <!-- Mission Image -->
          <div class="relative">
            <img
              src="/images/teaching.webp"
              alt="Mission and Vision of SERA Digital Hub"
              class="rounded-lg shadow-xl"
            />
          </div>

          <!-- Mission and Vision Text -->
          <div>
            <!-- Mission -->
            <h2 class="text-3xl font-semibold mb-6">
              Our Mission: Empowering the Digital Future of Nepal
            </h2>
            <p
              class="text-lg text-gray-700 mb-8 leading-relaxed max-w-2xl mx-auto"
            >
              Our mission at
              <span class="sera-digital">SERA Digital Hub</span> is to lead the
              digital revolution by providing world-class IT training, tailored
              digital marketing strategies, and innovative software development
              services. We aim to equip individuals and businesses with the
              skills and tools necessary to thrive in Nepal's competitive and
              fast-growing digital economy. Through continuous innovation and
              excellence, we work to build a smarter, more tech-driven Nepal.
            </p>

            <!-- Vision -->
            <h2 class="text-3xl font-semibold mb-6">
              Our Vision: Pioneering Digital Transformation in Nepal
            </h2>
            <p
              class="text-lg text-gray-700 mb-8 leading-relaxed max-w-2xl mx-auto"
            >
              Our vision at
              <span class="sera-digital">SERA Digital Hub</span> is to redefine
              Nepal's future by setting new standards in IT education, digital
              solutions, and business growth. We strive to be recognized as the
              top IT company in Nepal, fostering partnerships with global tech
              leaders and helping local businesses excel through technology. We
              aim to create an inclusive digital ecosystem where everyone, from
              entrepreneurs to enterprises, can unlock their full potential.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <CtaSection />
  </main>
</template>

<script setup>
import PageHeader from "@/components/shared/PageHeader.vue";
import CtaSection from "@/components/cta/cta.vue";

const stats = [
  { value: "100+", label: "Projects Delivered in Nepal" },
  { value: "50+", label: "Happy Clients in IT and Digital Marketing" },
  { value: "15+", label: "Expert Team Members" },
  { value: "8+", label: "Years of Excellence in IT Solutions" },
];
</script>
