<template>
  <article class="product-card">
    <div class="product-card__image-wrapper">
      <img :src="image" :alt="name" class="product-card__image" />
      <button
        class="product-card__favorite"
        type="button"
        aria-label="Добавить в избранное"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z"
            stroke="black"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
    </div>

    <div class="product-card__content">
      <div class="product-card__price-row">
        <span class="product-card__price">{{ price }} ₽</span>
        <span class="product-card__badge">{{ halfPrice }} ₽ × 2</span>
      </div>
      <h3 class="product-card__name">{{ name }}</h3>
    </div>
  </article>
</template>

<script lang="ts" setup>
const props = defineProps<{
  image: string;
  name: string;
  price: number | string;
}>();

const halfPrice = computed(() => {
  return Number(props.price) / 2;
});
</script>

<style lang="scss" scoped>
.product-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  font-family: sans-serif;

  &__image-wrapper {
    position: relative;
    width: 100%;
    padding-top: 100%; /* 1:1 Aspect Ratio */
    overflow: hidden;
  }

  &__image {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  &__favorite {
    position: absolute;
    top: 12px;
    right: 12px;
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    border: none;
    cursor: pointer;
    padding: 0;
    transition: opacity 0.2s ease;
    z-index: 2;

    &:hover {
      opacity: 0.6;
    }
  }

  &__content {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__price-row {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  &__price {
    font-size: 24px;
    font-weight: 500;
    color: #000;
  }

  &__badge {
    display: inline-flex;
    align-items: center;
    background-color: #000;
    color: #fff;
    font-size: 14px;
    font-weight: 500;
    padding: 2px 6px;
    border-radius: 6px;
    line-height: 1;
  }

  &__old-price {
    text-decoration: line-through;
    color: rgba(255, 255, 255, 0.6);
    margin-right: 4px;
  }

  &__multiplier {
    color: #fff;
  }

  &__name {
    font-size: 16px;
    font-weight: 400;
    color: #000;
    margin: 0;
    line-height: 1.4;
  }
}
</style>
