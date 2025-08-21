<template>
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
        placeholder="Enter your first name"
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
        placeholder="Enter your last name"
        required
      />
    </div>

    <!-- Email -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
      <input
        v-model="form.email"
        type="email"
        name="Email"
        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
        placeholder="Enter your email"

        required
      />
    </div>

    <!-- Phone Number -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-1"
        >Phone Number</label
      >
      <input
        v-model="form.phone"
        type="tel"
        name="Phone Number"
        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
        placeholder="Enter your phone number"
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
        placeholder="Enter your message"
      ></textarea>
    </div>

    <!-- Submit Button -->
    <button
      :disabled="isSubmitting"
      type="submit"
      class="w-full bg-green-600 text-white py-3 px-6 rounded-full font-semibold hover:bg-green-700 transition"
    >
      {{ isSubmitting ? "Sending..." : "Send Message" }}
    </button>
  </form>
</template>

<script setup>
import { reactive, ref } from "vue";
import Swal from "sweetalert2";

const form = reactive({
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: "",
});

const isSubmitting = ref(false);

const handleSubmit = async () => {
  if (
    !form.firstName ||
    !form.lastName ||
    !form.email ||
    !form.message ||
    !form.phone
  ) {
    return Swal.fire({
      title: "Please fill in all fields",
      icon: "warning",
    });
  }

  isSubmitting.value = true;
  document.body.style.overflow = "hidden"; // Disable scrolling

  try {
    const response = await fetch(
      "https://formsubmit.co/ajax/training@sera.com.np",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      }
    );

    if (response.ok) {
      Swal.fire({
        title: "Sent Successfully!",
        text: "We will get back to you soon.",
        icon: "success",
      });
      Object.keys(form).forEach((key) => (form[key] = "")); // Reset form
    } else {
      throw new Error("Failed to send");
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
