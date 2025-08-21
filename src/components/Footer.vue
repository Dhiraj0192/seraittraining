<template>
  <footer class="bg-gray-900 text-white py-12">
    <div class="lg:px-32 mx-auto px-4">
      <div class="grid grid-cols-1 md:grid-cols-5 gap-8">
        <!-- Branding Section -->
        <div>
          <div class="flex items-center gap-2 mb-4">
            <h3
              class="font-bold text-xl font-family-Nasalisation animate-gradient"
            >
              <span class="bg-clip-text text-transparent sera-digital">
                Sera IT Training
              </span>
            </h3>
          </div>
          <p class="text-gray-400">
            Empowering learners with world-class IT skills through practical and
            industry-relevant courses tailored for beginners and professionals.
          </p>
        </div>

        <!-- Contact Information Section -->
        <div>
          <h3 class="font-bold mb-4" style="color: #ebed9e">Contact Us</h3>
          <ul class="space-y-3 text-gray-400">
            <li class="flex items-start">
              <i class="pi pi-map-marker mt-1 mr-2 text-blue-400"></i>
              <span>Shorakhutte Chowk, Kathmandu 44600, Nepal</span>
            </li>
            <li class="flex items-start">
              <i class="pi pi-envelope mt-1 mr-2 text-blue-400"></i>
              <a href="mailto:contact@sera.com.np" class="hover:text-blue-400 transition-colors">contact@sera.com.np</a>
            </li>
            <li class="flex items-start">
              <i class="pi pi-phone mt-1 mr-2 text-blue-400"></i>
              <a href="tel:+9779802265464" class="hover:text-blue-400 transition-colors">+977 9802265464</a>
            </li>
          </ul>
        </div>

        <!-- Opening Hours Section -->
        <div>
          <h3 class="font-bold mb-4" style="color: #ebed9e">Opening Hours</h3>
          <ul class="space-y-2 text-gray-400">
            <li class="flex items-start">
              <i class="pi pi-clock mt-1 mr-2 text-blue-400"></i>
              <div>
                <p>Sunday - Friday:</p>
                <p>7:00 AM - 6:00 PM</p>
                <p class="text-xs mt-1">Closed on Saturdays</p>
              </div>
            </li>
          </ul>
        </div>

        <!-- Policies Section -->
        <div>
          <h3 class="font-bold mb-4" style="color: #ebed9e">Others</h3>
          <ul class="space-y-2 text-gray-400">
            <li>
              <router-link
                to="/privacy-policy"
                class="hover:text-blue-400 transition-colors"
                >Privacy Policy</router-link
              >
            </li>
            <li>
              <router-link
                to="/terms-and-conditions"
                class="hover:text-blue-400 transition-colors"
                >Terms and Conditions</router-link
              >
            </li>
            <li>
              <router-link
                to="/cookie-policy"
                class="hover:text-blue-400 transition-colors"
                >Cookie Policy</router-link
              >
            </li>
            <li>
              <a
                href="/sitemap.xml"
                class="hover:text-blue-400 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                Sitemap
              </a>
            </li>
          </ul>
        </div>

        <!-- Company Section -->
        <div>
          <h3 class="font-bold mb-4" style="color: #ebed9e">Company</h3>
          <ul class="space-y-2 text-gray-400">
            <li>
              <a
                href="https://sera.com.np/about-us"
                class="hover:text-blue-400 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                >About Us</a
              >
            </li>
            <li>
              <a
                href="https://sera.com.np/portfolio"
                class="hover:text-blue-400 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                >Portfolio</a
              >
            </li>
            <li>
              <a
                href="https://sera.com.np/blogs"
                class="hover:text-blue-400 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                >Blogs</a
              >
            </li>
            <li>
              <a
                href="/contact-us"
                class="hover:text-blue-400 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                >Contact</a
              >
            </li>
          </ul>
        </div>

        <!-- Social Media Section -->
        <div>
          <h3 class="font-bold mb-4" style="color: #ebed9e">Connect</h3>
          <div class="flex gap-4">
            <a
              href="https://www.facebook.com/seradigitalhub/"
              aria-label="Sera IT Training on Facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i
                class="pi pi-facebook text-xl cursor-pointer hover:text-blue-400"
              ></i>
            </a>
            <a
              href="https://www.youtube.com/@seradigitalhub"
              aria-label="Sera IT Training on YouTube"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i
                class="pi pi-youtube text-xl cursor-pointer hover:text-blue-400"
              ></i>
            </a>
            <a
              href="https://www.instagram.com/sera_digital_hub/"
              aria-label="Sera IT Training on Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i
                class="pi pi-instagram text-xl cursor-pointer hover:text-blue-400"
              ></i>
            </a>
            <a
              href="https://www.linkedin.com/company/sera-digital-hub/"
              aria-label="Sera IT Training on LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i
                class="pi pi-linkedin text-xl cursor-pointer hover:text-blue-400"
              ></i>
            </a>
          </div>
        </div>
      </div>

      <!-- Footer Bottom Section -->
      <div class="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
        <p>
          &copy; {{ new Date().getFullYear() }}
          <span class="sera-digital">Sera Digital Hub</span>. All rights
          reserved.
        </p>
      </div>
    </div>
  </footer>
</template>
