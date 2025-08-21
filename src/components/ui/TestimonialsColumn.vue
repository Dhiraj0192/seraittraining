<template>
  <div :class="className" :style="`height: ${containerHeight}px; overflow: hidden;`">
    <div ref="columnRef" class="flex flex-col gap-6 pb-6 bg-background">
      <template v-for="(_, index) in 2" :key="index">
        <TestimonialCard
          v-for="(testimonial, i) in testimonials"
          :key="i + '-' + index"
          :text="testimonial.text"
          :image="testimonial.image"
          :name="testimonial.name"
          :role="testimonial.role"
        />
      </template>
    </div>
  </div>
</template>

<script setup>
import TestimonialCard from './TestimonialCard.vue';
import { ref, onMounted } from 'vue';
import { gsap } from 'gsap';

const props = defineProps({
  testimonials: { type: Array, required: true },
  className: { type: String, default: '' },
  duration: { type: Number, default: 10 },
});

const cardHeight = 256;
const gap = 24;
const containerHeight = cardHeight * 4 + gap * 3; // 4 cards, 3 gaps
const scrollDistance = cardHeight * 4 + gap * 3; // scroll by 4 cards

const columnRef = ref(null);

onMounted(() => {
  if (columnRef.value) {
    gsap.to(columnRef.value, {
      y: -scrollDistance,
      duration: props.duration,
      ease: 'linear',
      repeat: -1,
      repeatRefresh: true,
      modifiers: {
        y: gsap.utils.unitize(y => parseFloat(y) % -scrollDistance),
      },
    });
  }
});
</script> 