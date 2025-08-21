<template>
  <main class="bg-gradient-to-br from-gray-50 to-blue-50">
    <!-- Hero Section -->
    <section class="relative h-[340px] md:h-[420px] flex items-center justify-center overflow-hidden">
      <img
        src="/images/Testimonials_hero.jpg"
        alt="Contact us - Get in touch with SERA IT Training"
        class="absolute inset-0 w-full h-full object-cover object-center z-0 scale-110 blur-sm opacity-40"
      />
      <div class="absolute inset-0 bg-gradient-to-r from-green-900/80 via-blue-900/70 to-purple-900/80 z-10"></div>
      <div class="absolute inset-0 bg-black/30 z-10"></div>
      <div class="relative z-20 flex flex-col items-center justify-center text-center px-4">
        <h1 class="text-3xl md:text-5xl font-bold text-white drop-shadow-lg mb-4">Contact Us</h1>
        <p class="text-lg md:text-xl text-white/90 max-w-2xl drop-shadow-md">
          Get in touch with our team. We'd love to hear from you and help you start your digital journey!
        </p>
      </div>
    </section>

    <!-- Main Contact Section -->
    <section class="py-20 px-4 lg:px-32">
      <div class="container mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-20">
          <!-- Contact Form -->
          <div class="bg-white p-8 lg:p-10 rounded-3xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
            <div class="text-center mb-8">
              <div class="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <i class="pi pi-send text-2xl text-white"></i>
              </div>
              <h2 class="text-3xl font-bold text-gray-800 mb-2">Send Us a Message</h2>
              <p class="text-gray-600">We'll get back to you within 24 hours</p>
            </div>
            <ContactForm />
          </div>

          <!-- Contact Information -->
          <div class="space-y-8">
            <div class="text-center lg:text-left mb-8">
              <h2 class="text-3xl font-bold text-gray-800 mb-4">Get in Touch</h2>
              <p class="text-gray-600 text-lg">Ready to start your journey with us? Reach out through any of these channels.</p>
            </div>
            
            <ContactInfo />

            <!-- Social Media Links -->
            <div class="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
              <h3 class="font-bold text-xl mb-4 text-gray-800 flex items-center gap-2">
                <i class="pi pi-share-alt text-green-600"></i>
                Follow Us
              </h3>
              <p class="text-gray-600 mb-4">Stay connected with us on social media for updates and insights.</p>
              <div class="flex gap-4 justify-center lg:justify-start">
                <a
                  v-for="social in socialLinks"
                  :key="social.icon"
                  :href="social.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="p-4 bg-gradient-to-r from-green-500 to-blue-600 rounded-full hover:from-blue-600 hover:to-green-500 text-white transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
                >
                  <i :class="social.icon + ' text-xl'"></i>
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Google Map with enhanced styling -->
        <div class="mt-20 bg-white p-8 lg:p-10 rounded-3xl shadow-xl border border-gray-100">
          <div class="text-center mb-8">
            <div class="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <i class="pi pi-map-marker text-2xl text-white"></i>
            </div>
            <h3 class="text-3xl font-bold text-gray-800 mb-2">Our Location</h3>
            <p class="text-gray-600">Visit us at our training center in Kathmandu</p>
          </div>
          
          <div class="relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14127.695562854888!2d85.29883051738281!3d27.719636100000013!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19855360ab4d%3A0xe679aac489cd0007!2sSERA%20Digital%20Hub!5e0!3m2!1sen!2snp!4v1737010903718!5m2!1sen!2snp"
              width="100%"
              height="450"
              style="border: 0; border-radius: 20px;"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              class="shadow-lg"
            ></iframe>
            
            <!-- Overlay with address info -->
            <div class="absolute top-4 left-4 bg-white p-4 rounded-xl shadow-lg border border-gray-100 max-w-xs">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center">
                  <i class="pi pi-map-marker text-white"></i>
                </div>
                <div>
                  <h4 class="font-semibold text-gray-800">SERA Digital Hub</h4>
                  <p class="text-sm text-gray-600">Shorakhutte Chowk, Kathmandu</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import ContactForm from "@/components/contact/ContactForm.vue";
import ContactInfo from "@/components/contact/ContactInfo.vue";

const socialLinks = [
  {
    icon: "pi pi-facebook",
    url: "https://www.facebook.com/seradigitalhub/",
  },
  {
    icon: "pi pi-youtube",
    url: "https://www.youtube.com/@seradigitalhub",
  },
  {
    icon: "pi pi-instagram",
    url: "https://www.instagram.com/sera_digital_hub/",
  },
  {
    icon: "pi pi-linkedin",
    url: "https://www.linkedin.com/company/sera-digital-hub/",
  },
];
</script>

<style scoped>
/* Custom scrollbar for better UX */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(to bottom, #4fba32, #3fa3e1);
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(to bottom, #3fa3e1, #4fba32);
}

/* Smooth transitions */
* {
  transition: all 0.3s ease;
}
</style>
