<template>
  <div class="relative h-full w-full" :class="containerClass">
    <div
      ref="containerRef"
      class="absolute inset-0 z-0 flex h-full w-full items-center justify-center bg-transparent"
    >
      <canvas ref="canvasRef"></canvas>
    </div>
    <div class="relative z-10" :class="customClass">
      <slot />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { createNoise3D } from 'simplex-noise'; 

const props = defineProps({
  particleCount: { type: Number, default: 700 },
  rangeY: { type: Number, default: 100 },
  baseSpeed: { type: Number, default: 0.0 },
  rangeSpeed: { type: Number, default: 1.5 },
  baseRadius: { type: Number, default: 1 },
  rangeRadius: { type: Number, default: 2 },
  baseHue: { type: Number, default: 220 },
  backgroundColor: { type: String, default: '#000000' },
  containerClass: { type: String, default: '' },
  customClass: { type: String, default: '' }
});

const canvasRef = ref(null);
const containerRef = ref(null);
let animationFrameId = null;
const particleCount = props.particleCount;
const particlePropCount = 9;
const particlePropsLength = particleCount * particlePropCount;
const rangeY = props.rangeY;
const baseTTL = 50;
const rangeTTL = 150;
const baseSpeed = props.baseSpeed;
const rangeSpeed = props.rangeSpeed;
const baseRadius = props.baseRadius;
const rangeRadius = props.rangeRadius;
const baseHue = props.baseHue;
const rangeHue = 100;
const noiseSteps = 3;
const xOff = 0.00125;
const yOff = 0.00125;
const zOff = 0.0005;
const backgroundColor = props.backgroundColor;
let tick = 0;
const noise3D = createNoise3D();
let particleProps = new Float32Array(particlePropsLength);
let center = [0, 0];

const rand = n => n * Math.random();
const randRange = n => n - rand(2 * n);
const fadeInOut = (t, m) => {
  let hm = 0.5 * m;
  return Math.abs(((t + hm) % m) - hm) / hm;
};
const lerp = (n1, n2, speed) => (1 - speed) * n1 + speed * n2;

function setup() {
  const canvas = canvasRef.value;
  const container = containerRef.value;
  if (canvas && container) {
    const ctx = canvas.getContext('2d');
    if (ctx) {
      resize(canvas, ctx);
      initParticles();
      draw(canvas, ctx);
    }
  }
}

function initParticles() {
  tick = 0;
  particleProps = new Float32Array(particlePropsLength);
  for (let i = 0; i < particlePropsLength; i += particlePropCount) {
    initParticle(i);
  }
}

function initParticle(i) {
  const canvas = canvasRef.value;
  if (!canvas) return;
  let x, y, vx, vy, life, ttl, speed, radius, hue;
  x = rand(canvas.width);
  y = center[1] + randRange(rangeY);
  vx = 0;
  vy = 0;
  life = 0;
  ttl = baseTTL + rand(rangeTTL);
  speed = baseSpeed + rand(rangeSpeed);
  radius = baseRadius + rand(rangeRadius);
  hue = baseHue + rand(rangeHue);
  particleProps.set([x, y, vx, vy, life, ttl, speed, radius, hue], i);
}

function draw(canvas, ctx) {
  tick++;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = backgroundColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  drawParticles(ctx);
  renderGlow(canvas, ctx);
  renderToScreen(canvas, ctx);
  animationFrameId = window.requestAnimationFrame(() => draw(canvas, ctx));
}

function drawParticles(ctx) {
  for (let i = 0; i < particlePropsLength; i += particlePropCount) {
    updateParticle(i, ctx);
  }
}

function updateParticle(i, ctx) {
  const canvas = canvasRef.value;
  if (!canvas) return;
  let i2 = 1 + i,
    i3 = 2 + i,
    i4 = 3 + i,
    i5 = 4 + i,
    i6 = 5 + i,
    i7 = 6 + i,
    i8 = 7 + i,
    i9 = 8 + i;
  let n, x, y, vx, vy, life, ttl, speed, x2, y2, radius, hue;
  x = particleProps[i];
  y = particleProps[i2];
  n = noise3D(x * xOff, y * yOff, tick * zOff) * noiseSteps * Math.PI * 2;
  vx = lerp(particleProps[i3], Math.cos(n), 0.5);
  vy = lerp(particleProps[i4], Math.sin(n), 0.5);
  life = particleProps[i5];
  ttl = particleProps[i6];
  speed = particleProps[i7];
  x2 = x + vx * speed;
  y2 = y + vy * speed;
  radius = particleProps[i8];
  hue = particleProps[i9];
  drawParticle(x, y, x2, y2, life, ttl, radius, hue, ctx);
  life++;
  particleProps[i] = x2;
  particleProps[i2] = y2;
  particleProps[i3] = vx;
  particleProps[i4] = vy;
  particleProps[i5] = life;
  (checkBounds(x, y, canvas) || life > ttl) && initParticle(i);
}

function drawParticle(x, y, x2, y2, life, ttl, radius, hue, ctx) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineWidth = radius;
  ctx.strokeStyle = `hsla(${hue},100%,60%,${fadeInOut(life, ttl)})`;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.closePath();
  ctx.restore();
}

function checkBounds(x, y, canvas) {
  return x > canvas.width || x < 0 || y > canvas.height || y < 0;
}

function resize(canvas, ctx) {
  const { innerWidth, innerHeight } = window;
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  center[0] = 0.5 * canvas.width;
  center[1] = 0.5 * canvas.height;
}

function renderGlow(canvas, ctx) {
  ctx.save();
  ctx.filter = 'blur(8px) brightness(200%)';
  ctx.globalCompositeOperation = 'lighter';
  ctx.drawImage(canvas, 0, 0);
  ctx.restore();
  ctx.save();
  ctx.filter = 'blur(4px) brightness(200%)';
  ctx.globalCompositeOperation = 'lighter';
  ctx.drawImage(canvas, 0, 0);
  ctx.restore();
}

function renderToScreen(canvas, ctx) {
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.drawImage(canvas, 0, 0);
  ctx.restore();
}

function handleResize() {
  const canvas = canvasRef.value;
  const ctx = canvas?.getContext('2d');
  if (canvas && ctx) {
    resize(canvas, ctx);
  }
}

onMounted(() => {
  setup();
  window.addEventListener('resize', handleResize);
});
onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize);
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
  }
});
</script> 