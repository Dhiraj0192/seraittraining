<template>
  <div class="fixed top-0 left-0 w-full z-[999999]">
    <div ref="topbar" class="bg-gray-800 text-white">
      <div
        class="lg:px-32 mx-auto px-4 sm:px-6  flex justify-between items-center py-2"
      >
        <div class="flex items-center space-x-6">
          <a
            href="tel:+9779802265464"
            class="flex items-center space-x-2 text-sm text-gray-300 hover:text-white transition-colors duration-300"
          >
            <i class="pi pi-phone text-blue-400"></i>
            <span>+977 9802265464</span>
          </a>
          <a
            href="mailto:contact@sera.com.np"
            class="flex items-center space-x-2 text-sm text-gray-300 hover:text-white transition-colors duration-300"
          >
            <i class="pi pi-envelope text-blue-400"></i>
            <span>contact@sera.com.np</span>
          </a>
          <a
            href="https://maps.app.goo.gl/Shorakhutte+Chowk+Kathmandu" 
            target="_blank" 
            rel="noopener noreferrer"
            class="hidden sm:flex items-center space-x-2 text-sm text-gray-300 hover:text-white transition-colors duration-300"
          >
            <i class="pi pi-map-marker text-blue-400"></i>
            <span>Shorakhutte Chowk, Kathmandu</span>
          </a>
        </div>
        <div class="flex items-center space-x-4">
          <a
            href="https://www.facebook.com/seradigitalhub/"
            target="_blank"
            rel="noopener noreferrer"
            class="text-gray-300 hover:text-blue-400 transition-colors duration-300"
            ><i class="pi pi-facebook"></i
          ></a>
          <a
            href="https://www.youtube.com/@seradigitalhub"
            target="_blank"
            rel="noopener noreferrer"
            class="text-gray-300 hover:text-blue-400 transition-colors duration-300"
            ><i class="pi pi-youtube"></i
          ></a>
          <a
            href="https://www.linkedin.com/company/sera-digital-hub/"
            target="_blank"
            rel="noopener noreferrer"
            class="text-gray-300 hover:text-blue-400 transition-colors duration-300"
            ><i class="pi pi-linkedin"></i
          ></a>
          <a
            href="https://www.instagram.com/sera_digital_hub/"
            target="_blank"
            rel="noopener noreferrer"
            class="text-gray-300 hover:text-blue-400 transition-colors duration-300"
            ><i class="pi pi-instagram"></i
          ></a>
        </div>
      </div>
    </div>
    <header
      ref="navbar"
      class="relative w-full bg-white backdrop-blur-sm shadow-md -mt-11 z-[999999]"
    >
      <nav class="lg:px-32 mx-auto px-4 sm:px-6">
        <div class="flex items-center justify-between h-16">
          <div class="flex items-center">
            <router-link to="/" class="flex-shrink-0">
              <img
                ref="logo"
                src="/images/logo.png"
                alt="Sera IT Training"
                class="w-16 h-10"
              />
            </router-link>
          </div>

          <div class="hidden md:block">
            <ul class="ml-10 flex items-baseline space-x-4">
              <li v-for="item in items" :key="item.label" class="nav-item relative">
                <!-- Regular menu item -->
                <router-link
                  v-if="!item.isDropdown"
                  :to="item.to"
                  class="text-gray-700 hover:text-blue-400 px-3 py-2 rounded-md text-lg font-medium transition-colors duration-300"
                  active-class="text-blue-400 font-semibold"
                >
                  {{ item.label }}
                </router-link>
                
                <!-- Dropdown menu item -->
                <div v-else class="dropdown-container relative">
                  <a 
                    href="#" 
                    class="text-gray-700 hover:text-blue-400 px-3 py-2 rounded-md text-lg font-medium transition-colors duration-300 flex items-center"
                    @click.prevent="toggleDropdown(item)"
                    @mouseenter="handleMouseEnter(item)"
                  >
                    {{ item.label }}
                    <i class="pi pi-angle-down ml-1 transition-transform" :class="{'rotate-180': item.isDropdownOpen}"></i>
                  </a>
                  
                  <!-- Dropdown menu with improved visibility -->
                  <div 
                    class="dropdown-menu absolute bg-white shadow-lg rounded-lg py-2 mt-1 min-w-[200px] z-50 border border-gray-100"
                    :class="{'block': item.isDropdownOpen, 'hidden': !item.isDropdownOpen}"
                    style="top: 100%; left: 0;"
                    @mouseleave="handleMouseLeave(item)"
                  >
                    <!-- Add invisible area to prevent menu from closing when cursor moves from link to menu -->
                    <div class="absolute h-4 w-full -top-4 left-0"></div>
                    
                    <div class="py-1 dropdown-content">
                      <router-link
                        v-for="dropdownItem in item.dropdownItems"
                        :key="dropdownItem.label"
                        :to="dropdownItem.to"
                        class="block px-4 py-3 text-gray-700 hover:bg-green-50 hover:text-green-600 transition-colors font-medium"
                        active-class="bg-green-50 text-green-600 font-semibold"
                      >
                        {{ dropdownItem.label }}
                      </router-link>
                    </div>
                  </div>
                </div>
              </li>
            </ul>
          </div>

          <div class="hidden md:block">
            <router-link to="/contact-us">
              <Button
                ref="contactButton"
                label="Contact Us"
                icon="pi pi-send"
                class="contact-button text-white py-2 px-6 bg-gradient-to-r from-[#4fba32] to-[#3fa3e1] hover:bg-gradient-to-l focus:ring-4 focus:ring-green-300 transition-all duration-300 transform hover:scale-105"
              />
            </router-link>
          </div>

          <div class="md:hidden flex items-center">
            <button @click="toggleMobileMenu" class="mobile-menu-button">
              <i class="pi pi-bars text-2xl text-gray-700"></i>
            </button>
          </div>
        </div>
      </nav>

      <!-- Mobile menu -->
      <div v-show="isMobileMenuOpen" class="md:hidden mobile-menu">
        <ul class="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          <li v-for="item in items" :key="item.label">
            <!-- Regular menu item -->
            <router-link
              v-if="!item.isDropdown"
              :to="item.to"
              class="text-gray-700 hover:text-blue-400 block px-3 py-2 rounded-md text-base font-medium"
              active-class="text-blue-400 font-semibold"
              @click="closeMobileMenu"
            >
              {{ item.label }}
            </router-link>
            
            <!-- Dropdown menu for mobile -->
            <div v-else class="py-1">
              <div 
                class="text-gray-700 flex items-center justify-between px-3 py-2 rounded-md text-base font-medium cursor-pointer"
                @click="toggleMobileSubmenu(item)"
              >
                {{ item.label }}
                <i :class="['pi', item.isOpen ? 'pi-angle-up' : 'pi-angle-down', 'ml-2']"></i>
              </div>
              
              <div v-show="item.isOpen" class="pl-4 border-l-2 border-green-500 ml-3 space-y-1 mt-1">
                <router-link
                  v-for="dropdownItem in item.dropdownItems"
                  :key="dropdownItem.label"
                  :to="dropdownItem.to"
                  class="text-gray-600 hover:text-blue-400 block px-3 py-2 rounded-md text-sm font-medium"
                  active-class="text-blue-400 font-semibold"
                  @click="closeMobileMenu"
                >
                  {{ dropdownItem.label }}
                </router-link>
              </div>
            </div>
          </li>
        </ul>
        <div class="px-4 py-2">
          <router-link to="/contact-us">
            <Button
              label="Contact Us"
              icon="pi pi-send"
              class="w-full text-white py-3 px-6 bg-gradient-to-r from-[#4fba32] to-[#3fa3e1] hover:bg-gradient-to-l focus:ring-4 focus:ring-green-300 transition-all duration-300"
              @click="closeMobileMenu"
            />
          </router-link>
        </div>
      </div>
    </header>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import { gsap } from "gsap";

const router = useRouter();
const topbar = ref(null);
const navbar = ref(null);
const logo = ref(null);
const contactButton = ref(null);
const isMobileMenuOpen = ref(false);

const items = ref([
  { label: "Home", to: "/" },
  { 
    label: "Student World", 
    to: "#",
    isDropdown: true,
    dropdownItems: [
      { label: "Courses", to: "/courses" },
      { label: "Typing Test", to: "/typing-exam" },
    ]
  },
  { label: "Testimonials", to: "/testimonials" },
]);

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
};

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false;
};

// Initialize dropdown items with isOpen property for mobile and isDropdownOpen for desktop
items.value.forEach(item => {
  if (item.isDropdown) {
    item.isOpen = false;
    item.isDropdownOpen = false;
  }
});

const toggleMobileSubmenu = (item) => {
  item.isOpen = !item.isOpen;
};

// Handle dropdown toggle on click
const toggleDropdown = (item) => {
  // Close all other dropdowns first
  items.value.forEach(menuItem => {
    if (menuItem !== item && menuItem.isDropdown) {
      menuItem.isDropdownOpen = false;
    }
  });
  
  // Toggle the clicked dropdown
  item.isDropdownOpen = !item.isDropdownOpen;
};

// For desktop - handle mouse enter 
const handleMouseEnter = (item) => {
  // We'll use a short timeout to prevent accidental triggering
  setTimeout(() => {
    item.isDropdownOpen = true;
  }, 100);
};

// For desktop - handle mouse leave
const handleMouseLeave = (item) => {
  // Add a small delay to prevent menu from closing too quickly
  setTimeout(() => {
    item.isDropdownOpen = false;
  }, 150);
};

// Close all dropdowns when clicking outside
const closeDropdownsOnOutsideClick = (event) => {
  const isDropdownClick = event.target.closest('.dropdown-container');
  if (!isDropdownClick) {
    items.value.forEach(item => {
      if (item.isDropdown) {
        item.isDropdownOpen = false;
      }
    });
  }
};

const lastScrollY = ref(0);
const isTopbarHidden = ref(false);

const handleScroll = () => {
  const currentScrollY = window.scrollY;
  const topbarHeight = topbar.value.offsetHeight;

  if (currentScrollY > lastScrollY.value && currentScrollY > topbarHeight) {
    if (!isTopbarHidden.value) {
      isTopbarHidden.value = true;
      gsap.to(topbar.value, {
        y: -topbarHeight,
        duration: 0.4,
        ease: "power3.out",
      });
      gsap.to(navbar.value, { top: 0, duration: 0.4, ease: "power3.out" });
    }
  } else if (currentScrollY < lastScrollY.value) {
    if (isTopbarHidden.value) {
      isTopbarHidden.value = false;
      gsap.to(topbar.value, { y: 0, duration: 0.4, ease: "power3.out" });
      gsap.to(navbar.value, {
        top: topbarHeight,
        duration: 0.4,
        ease: "power3.out",
      });
    }
  }

  lastScrollY.value = currentScrollY <= 0 ? 0 : currentScrollY;
};

onMounted(() => {
  const topbarHeight = topbar.value.offsetHeight;
  gsap.set(navbar.value, { top: topbarHeight });

  window.addEventListener("scroll", handleScroll);
  
  // Add event listener to close dropdowns when clicking outside
  document.addEventListener('click', closeDropdownsOnOutsideClick);

  const tl = gsap.timeline();

  tl.from(topbar.value, {
    yPercent: -100,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
  }).from(
    navbar.value,
    {
      yPercent: -100,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    },
    "-=0.5"
  );
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
  document.removeEventListener('click', closeDropdownsOnOutsideClick);
});
</script>

<style scoped>
.container {
  max-width: 1200px;
}

.contact-button {
  border-radius: 9999px;
}

.dropdown-menu {
  transition: all 0.2s ease;
  transform-origin: top center;
}

.dropdown-menu.block {
  animation: dropdownFade 0.3s ease forwards;
}

/* Better hover area for dropdown items */
.dropdown-content a {
  display: block;
  white-space: nowrap;
  transition: all 0.2s ease;
}

@keyframes dropdownFade {
  from {
    opacity: 0;
    transform: translateY(5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Add some subtle visual feedback when dropdown is open */
.dropdown-container {
  position: relative;
}

/* Rotate the dropdown arrow with smooth animation */
.pi-angle-down {
  transition: transform 0.3s ease;
}

.rotate-180 {
  transform: rotate(180deg);
}

/* Improve mobile dropdown styling */
.mobile-menu {
  max-height: calc(100vh - 64px); /* Adjust to your header height */
  overflow-y: auto;
  transition: all 0.3s ease;
}

.mobile-menu {
  background-color: rgba(255, 255, 255, 0.95);
}

.dropdown-menu {
  transition: all 0.3s ease;
  transform-origin: top center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.dropdown-menu.block {
  animation: dropdownFade 0.3s ease forwards;
  display: block;
}

/* Add invisible padding to prevent menu from closing when moving cursor */
.dropdown-menu::before {
  content: '';
  position: absolute;
  top: -10px;
  left: 0;
  width: 100%;
  height: 10px;
  background: transparent;
}

/* Make dropdown items larger targets */
.dropdown-content a {
  display: block;
  white-space: nowrap;
}

@keyframes dropdownFade {
  from {
    opacity: 0;
    transform: translateY(5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.dropdown-container {
  /* Give some padding to make hover area larger */
  padding: 0.5rem 0;
}
</style>
