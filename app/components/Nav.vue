<template>
  <nav class="nav">
    <NuxtLink to="/men" class="nav__link">Мужчинам</NuxtLink>
    <NuxtLink to="/women" class="nav__link">Женщинам</NuxtLink>
    <NuxtLink to="/catalog" class="nav__link">Каталог</NuxtLink>
    <NuxtLink to="/delivery" class="nav__link">Доставка</NuxtLink>
    <NuxtLink to="/blog" class="nav__link">Блог</NuxtLink>
    <NuxtLink to="/about" class="nav__link">О нас</NuxtLink>
  </nav>
</template>

<script lang="ts" setup></script>

<style scoped>
.nav {
  background-color: #f5f5f5; /* Light grey background */
  font-family: "Inter", sans-serif;
  display: flex;
  justify-content: center;
  gap: 40px; /* Adjust spacing as needed */
  flex-wrap: wrap;
  max-width: 1440px;
  margin: auto;
  padding: 10px 24px;
}

.nav__link {
  text-decoration: none;
  color: #000000;
  font-size: 16px;
  font-weight: 400;
  transition: color 0.2s ease;
}

.nav__link:hover {
  color: #555555;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .nav {
    flex-direction: column;
    align-items: center;
    gap: 20px;
  }
}
</style>
