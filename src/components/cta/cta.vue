<template>
  <section
    id="contact"
    class="py-8 bg-gray-200 text-black relative overflow-hidden"
    aria-labelledby="contact-heading"
  >
    <div class="container mx-auto px-4 text-center">
    
      <h2
        id="contact-heading"
        class="text-3xl font-bold mb-4 text-black"
        aria-label="Contact SERA IT Training"
      >
        Join Hands with SERA IT Training
      </h2>
      <p class="text-lg mb-6 max-w-lg mx-auto text-black">
        Unlock your potential with expert IT training and customized solutions.
        Let's start your digital journey today.
      </p>
      <router-link to="/contact-us">
        <Button
          label="Contact Us"
          icon="pi pi-send"
          class="p-button-lg custom-get-started text-white py-3 px-6 bg-gradient-to-r from-[#4fba32] to-[#3fa3e1] hover:bg-gradient-to-l hover:from-[#3fa3e1] hover:to-[#4fba32] focus:ring-4 focus:ring-green-300 transition-all duration-300 transform hover:scale-105"
          aria-label="Go to Contact Us page for SERA IT Training"
        />
      </router-link>
    </div>

    <!-- Floating Icons (Only for desktop view) -->
    <div
      class="absolute top-0 left-0 transform -translate-x-1/2 hidden md:block"
    >
      <div class="floating-icon icon-left"></div>
    </div>
    <div
      class="absolute top-0 right-0 transform translate-x-1/2 hidden md:block"
    >
      <div class="floating-icon icon-right"></div>
    </div>
  </section>
</template>

<script setup>

</script>

<style scoped>
/* Floating Icon Styles */
.floating-icon {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #4fba32 60%, #3fa3e1 100%);
  opacity: 0.8;
  width: 50px;
  height: 50px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
  animation: float 5s ease-in-out infinite, moveAround 10s ease-in-out infinite;
}

.floating-icon.icon-left {
  left: -20px;
  top: 20%;
  background-image: url("/icons/icon-left.svg");
  background-size: cover;
}

.floating-icon.icon-right {
  right: -20px;
  top: 40%;
  background-image: url("/icons/icon-right.svg");
  background-size: cover;
}

/* Animation for floating icons */
@keyframes float {
  0% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-15px);
  }
  100% {
    transform: translateY(0);
  }
}

@keyframes moveAround {
  0% {
    transform: translateX(0) translateY(0);
  }
  25% {
    transform: translateX(20px) translateY(-20px);
  }
  50% {
    transform: translateX(-20px) translateY(20px);
  }
  75% {
    transform: translateX(15px) translateY(-15px);
  }
  100% {
    transform: translateX(0) translateY(0);
  }
}

/* Ensure floating icons are hidden on small screens */
@media (max-width: 767px) {
  .floating-icon {
    display: none;
  }
}
</style>
