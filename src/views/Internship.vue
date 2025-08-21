<template>
  <main>
    <PageHeader
      title="Internship Opportunities"
      description="Kickstart your career with hands-on experience in IT, digital marketing, and software development at SERA Digital Hub. Join a team dedicated to innovation and excellence."
    />

    <!-- Internship Section -->
    <section class="py-16 bg-transparent font-Barlow">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 class="text-3xl font-bold mb-6">
              Why Join Our Internship Program?
            </h2>
            <p class="text-gray-600 mb-4">
              At <span class="sera-digital">SERA Digital Hub</span>, we believe
              in nurturing future tech leaders by offering hands-on learning
              opportunities and real-world project experiences. Our internship
              program is designed to equip aspiring professionals with the
              skills they need to excel in today's competitive IT and digital
              landscape.
            </p>
            <ul class="list-disc list-inside text-gray-600 mb-6">
              <li>Work on live projects and gain industry experience.</li>
              <li>Learn from seasoned IT and marketing professionals.</li>
              <li>
                Enhance your technical, creative, and problem-solving skills.
              </li>
              <li>Networking opportunities within the IT industry.</li>
            </ul>
          </div>
          <div class="relative">
            <img
              src="/images/sera.webp"
              alt="Internship Opportunities at SERA Digital Hub"
              class="rounded-lg shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Application Form Section -->
    <section class="py-16 bg-white font-Barlow">
      <div class="container mx-auto px-4 max-w-5xl">
        <h2 class="text-3xl font-bold mb-8 text-center">Application Form</h2>
        <form @submit.prevent="handleSubmit" class="space-y-6">
          <!-- First Name -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >First Name</label
            >
            <input
              v-model="form.firstName"
              type="text"
              name="First Name"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          <!-- Last Name -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Last Name</label
            >
            <input
              v-model="form.lastName"
              type="text"
              name="Last Name"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          <!-- Email -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Email</label
            >
            <input
              v-model="form.email"
              type="email"
              name="Email"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          <!-- Mobile Number -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Mobile Number</label
            >
            <input
              v-model="form.mobileNumber"
              type="tel"
              name="Mobile Number"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          <!-- Contact Number -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Telephone Number (Optional)</label
            >
            <input
              v-model="form.contactNumber"
              type="tel"
              name="Contact Number"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <!-- Applying For -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Position Applying For</label
            >
            <input
              v-model="form.position"
              type="text"
              name="Position Applying For"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          <!-- Message -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Message</label
            >
            <textarea
              v-model="form.message"
              name="Message"
              rows="4"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              required
            ></textarea>
          </div>

          <!-- Submit Button -->
          <button
            :disabled="isSubmitting"
            type="submit"
            class="w-full py-3 px-6 rounded-lg font-semibold transition bg-gradient-to-r from-green-500 via-green-600 to-green-700 text-white hover:opacity-90"
          >
            {{ isSubmitting ? "Submitting..." : "Submit Application" }}
          </button>
        </form>
      </div>
    </section>

    <!-- CTA Section -->
    <CtaSection />
  </main>
</template>

<script setup>
import PageHeader from "@/components/shared/PageHeader.vue";
import CtaSection from "@/components/cta/cta.vue";
import { reactive, ref } from "vue";
import Swal from "sweetalert2";

const form = reactive({
  firstName: "",
  lastName: "",
  email: "",
  mobileNumber: "",
  contactNumber: "",
  position: "",
  message: "",
});

const isSubmitting = ref(false);

const handleSubmit = async () => {
  if (
    !form.firstName ||
    !form.lastName ||
    !form.email ||
    !form.mobileNumber ||
    !form.position ||
    !form.message
  ) {
    return Swal.fire({
      title: "Please fill in all required fields",
      icon: "warning",
    });
  }

  isSubmitting.value = true;
  document.body.style.overflow = "hidden"; // Disable scrolling

  try {
    const response = await fetch(
      "https://formsubmit.co/ajax/contact@sera.com.np",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      }
    );

    if (response.ok) {
      Swal.fire({
        title: "Application Submitted Successfully!",
        text: "We will get back to you soon.",
        icon: "success",
      });
      Object.keys(form).forEach((key) => (form[key] = "")); // Reset form
    } else {
      throw new Error("Failed to submit");
    }
  } catch (error) {
    Swal.fire({
      title: "Something went wrong!",
      html: "Please contact us directly at <strong>contact@sera.com.np</strong>",
      icon: "error",
      showCloseButton: true,
    });
  } finally {
    isSubmitting.value = false;
    document.body.style.overflow = "auto";
  }
};
</script>

<style scoped>
button:disabled {
  cursor: not-allowed;
  opacity: 0.7;
}

main {
  font-family: "Barlow", serif;
}
</style>
