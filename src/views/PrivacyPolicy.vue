<template>
  <main>
    <PageHeader
      title="Privacy Policy"
      description="Your privacy is important to us. This policy explains how we collect, use, and safeguard your information."
    />

    <section class="py-16">
      <div class="container mx-auto px-4 max-w-4xl">
        <div class="bg-white p-8 rounded-xl shadow-lg">
          <h2 class="text-2xl font-bold mb-6">1. Introduction</h2>
          <p class="text-gray-700 mb-6">
            Welcome to SERA IT Training ("we," "us," or "our"). This Privacy
            Policy explains how we collect, use, disclose, and protect your
            personal information when you engage with our IT training services,
            in compliance with Nepalese laws and global privacy standards.
          </p>

          <h2 class="text-2xl font-bold mb-6">2. Information We Collect</h2>
          <p class="text-gray-700 mb-6">
            We may collect the following types of information during your
            interactions:
          </p>
          <ul class="list-disc list-inside text-gray-700 mb-6">
            <li>
              <strong>Personal Information:</strong> Name, email, phone number,
              enrollment details, and payment information.
            </li>
            <li>
              <strong>Course Preferences:</strong> Your selected courses and
              training goals.
            </li>
            <li>
              <strong>Device Information:</strong> IP address, browser type, and
              operating system when accessing our platform.
            </li>
            <li>
              <strong>Cookies and Analytics:</strong> Data collected via cookies
              as outlined in our
              <a href="/cookie-policy" class="text-blue-600 hover:underline"
                >Cookie Policy</a
              >.
            </li>
          </ul>

          <h2 class="text-2xl font-bold mb-6">
            3. How We Use Your Information
          </h2>
          <p class="text-gray-700 mb-6">We use your information to:</p>
          <ul class="list-disc list-inside text-gray-700 mb-6">
            <li>Provide and manage your IT training experience.</li>
            <li>Send course updates, materials, and certification details.</li>
            <li>
              Enhance our training offerings and improve the learning platform.
            </li>
            <li>Respond to your queries and provide customer support.</li>
            <li>Ensure compliance with legal requirements.</li>
          </ul>

          <h2 class="text-2xl font-bold mb-6">4. Data Sharing Practices</h2>
          <p class="text-gray-700 mb-6">
            We do not sell your personal data. However, we may share it with:
          </p>
          <ul class="list-disc list-inside text-gray-700 mb-6">
            <li>
              <strong>Service Partners:</strong> Vendors assisting in hosting,
              payment processing, or certification services.
            </li>
            <li>
              <strong>Legal Authorities:</strong> For legal compliance or as
              required by authorities.
            </li>
          </ul>

          <h2 class="text-2xl font-bold mb-6">5. Data Retention</h2>
          <p class="text-gray-700 mb-6">
            We retain your information for as long as necessary to fulfill the
            purposes outlined in this policy or to comply with legal
            obligations. Once no longer required, your data will be securely
            deleted.
          </p>

          <h2 class="text-2xl font-bold mb-6">6. Your Rights</h2>
          <p class="text-gray-700 mb-6">
            You have the following rights under applicable laws:
          </p>
          <ul class="list-disc list-inside text-gray-700 mb-6">
            <li>Access and obtain a copy of your data.</li>
            <li>Request corrections to inaccurate or incomplete data.</li>
            <li>Request deletion of your data, subject to legal conditions.</li>
            <li>Withdraw consent for marketing communications at any time.</li>
          </ul>

          <h2 class="text-2xl font-bold mb-6">7. Data Security</h2>
          <p class="text-gray-700 mb-6">
            We take data security seriously and employ encryption, secure
            servers, and regular security checks to protect your information.
            However, no digital system is entirely foolproof.
          </p>

          <h2 class="text-2xl font-bold mb-6">
            8. International Data Transfers
          </h2>
          <p class="text-gray-700 mb-6">
            Your data may be transferred to regions outside of Nepal where
            equivalent data protection measures are maintained.
          </p>

          <h2 class="text-2xl font-bold mb-6">9. Policy Updates</h2>
          <p class="text-gray-700 mb-6">
            We may update this Privacy Policy to reflect changes in legal
            requirements or business practices. Please review this policy
            regularly for updates.
          </p>

          <h2 class="text-2xl font-bold mb-6">10. Contact Information</h2>
          <p class="text-gray-700">
            If you have questions or concerns about our privacy practices,
            please contact us at:
          </p>
          <p class="text-gray-700">
            Email:
            <a
              href="mailto:training@sera.com.np"
              class="text-blue-600 hover:underline"
              >training@sera.com.np</a
            ><br />
            Address: Shorakhutte Chowk, Nayabazar Marga, Kathmandu, Nepal
          </p>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import PageHeader from "@/components/shared/PageHeader.vue";
</script>

<style scoped>
h2 {
  color: #4fba32;
}
</style>
