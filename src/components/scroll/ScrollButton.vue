<template>
  <button
    v-if="isVisible"
    @click="scrollToTop"
    class="back-to-top fixed bottom-5 right-5 p-4 bg-gradient-to-r from-[#4fba32] to-[#3fa3e1] text-white rounded-lg shadow-xl transition-all duration-300 transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-blue-300"
    aria-label="Back to Top"
  >
    <span class="text-2xl">↑</span>
  </button>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const isVisible = ref(false);

// Function to check scroll position and toggle button visibility
const checkScrollPosition = () => {
  if (window.scrollY > 200) {
    isVisible.value = true; // Show the button when scroll position is greater than 200px
  } else {
    isVisible.value = false; // Hide the button otherwise
  }
};

// Function to smoothly scroll to the top
const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

// Adding scroll event listener
onMounted(() => {
  window.addEventListener("scroll", checkScrollPosition);
});

// Clean up event listener on component unmount
onUnmounted(() => {
  window.removeEventListener("scroll", checkScrollPosition);
});
</script>

<style scoped>
button {
  display: flex;
  justify-content: center;
  align-items: center;
}
/* Button position and z-index */
.back-to-top {
  z-index: 999;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  width: 50px; /* Smaller width */
  height: 50px; /* Smaller height */
}

/* Hover effect for better interaction */
.back-to-top:hover {
  background-color: #3fa3e1;
  transform: scale(1.1);
}

/* Focus effect for accessibility */
.back-to-top:focus {
  box-shadow: 0 0 0 4px rgba(63, 163, 225, 0.5); /* Focus ring for accessibility */
}

/* Adjust text size for smaller button */
.back-to-top span {
  transition: transform 0.3s ease-in-out;
  font-size: 1.5rem; /* Smaller font size */
  line-height: 1.5; /* Ensures the text is centered */
}
</style>
