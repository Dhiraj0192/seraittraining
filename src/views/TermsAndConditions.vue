<template>
  <main>
    <PageHeader
      title="Terms and Conditions"
      description="Please review these terms and conditions carefully before using our platform. By accessing our services, you agree to be bound by these terms."
    />

    <section class="py-16">
      <div class="container mx-auto px-4 max-w-4xl">
        <div class="bg-white p-8 rounded-xl shadow-lg">
          <h2 class="text-2xl font-bold mb-6">1. Acceptance of Terms</h2>
          <p class="text-gray-700 mb-6">
            By accessing or using our services, you confirm that you have read,
            understood, and agreed to these Terms and Conditions, as well as our
            <a href="/privacy-policy" class="text-blue-600 hover:underline"
              >Privacy Policy</a
            >. If you do not agree, you must immediately discontinue using our
            platform.
          </p>

          <h2 class="text-2xl font-bold mb-6">2. Eligibility</h2>
          <p class="text-gray-700 mb-6">
            You affirm that you are at least 18 years old or the age of majority
            in your jurisdiction. If you are using this service on behalf of an
            organization, you represent that you have the authority to bind that
            organization to these terms.
          </p>

          <h2 class="text-2xl font-bold mb-6">3. Modifications to Terms</h2>
          <p class="text-gray-700 mb-6">
            We reserve the right to revise these terms at any time, with or
            without notice. Continued use of the platform after changes are made
            constitutes your acceptance of the modified terms.
          </p>

          <h2 class="text-2xl font-bold mb-6">4. User Responsibilities</h2>
          <p class="text-gray-700 mb-6">You agree to:</p>
          <ul class="list-disc list-inside text-gray-700 mb-6">
            <li>
              Provide accurate and up-to-date information during account
              registration.
            </li>
            <li>
              Maintain the security of your account credentials and notify us
              immediately of any unauthorized use.
            </li>
            <li>
              Refrain from using the platform for unlawful, harmful, or abusive
              purposes.
            </li>
          </ul>

          <h2 class="text-2xl font-bold mb-6">5. Intellectual Property</h2>
          <p class="text-gray-700 mb-6">
            All content, trademarks, and intellectual property on this platform
            are owned by us or licensed to us. You are prohibited from
            reproducing, distributing, or creating derivative works without
            explicit written consent.
          </p>

          <h2 class="text-2xl font-bold mb-6">6. Limitation of Liability</h2>
          <p class="text-gray-700 mb-6">
            To the maximum extent permitted by law, we shall not be liable for
            any direct, indirect, incidental, or consequential damages arising
            from your use of the platform. Our total liability under any
            circumstances shall not exceed the amount you paid us for the
            service.
          </p>

          <h2 class="text-2xl font-bold mb-6">7. Indemnification</h2>
          <p class="text-gray-700 mb-6">
            You agree to indemnify and hold us harmless from any claims,
            damages, losses, or expenses arising from your use of the platform,
            your breach of these terms, or your violation of any third-party
            rights.
          </p>

          <h2 class="text-2xl font-bold mb-6">8. Termination</h2>
          <p class="text-gray-700 mb-6">
            We reserve the right to suspend or terminate your account at any
            time, for any reason, without notice or liability.
          </p>

          <h2 class="text-2xl font-bold mb-6">9. Governing Law</h2>
          <p class="text-gray-700 mb-6">
            These terms are governed by the laws of Nepal. Any disputes arising
            from these terms shall be resolved exclusively in the courts of
            Nepal.
          </p>

          <h2 class="text-2xl font-bold mb-6">10. Force Majeure</h2>
          <p class="text-gray-700 mb-6">
            We are not responsible for delays or failures caused by events
            beyond our reasonable control, including natural disasters,
            government actions, or internet disruptions.
          </p>

          <h2 class="text-2xl font-bold mb-6">11. Entire Agreement</h2>
          <p class="text-gray-700 mb-6">
            These terms, together with our Privacy Policy, constitute the entire
            agreement between you and us regarding your use of the platform.
          </p>

          <h2 class="text-2xl font-bold mb-6">12. Contact Information</h2>
          <p class="text-gray-700">
            If you have any questions about these Terms and Conditions, contact
            us at
            <a
              href="mailto:contact@sera.com.np"
              class="text-blue-600 hover:underline"
              >contact@sera.com.np</a
            >.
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
