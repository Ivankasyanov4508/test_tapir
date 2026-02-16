<template>
  <button class="load-more__button">
    <template v-if="pending"> Идет загрузка ... </template>
    <template v-else>
      {{ text }}
    </template>
  </button>
</template>

<script lang="ts" setup>
defineProps({
  text: {
    type: String,
    required: true,
  },
  pending: {
    type: Boolean,
    default: false,
  },
});
</script>

<style scoped>
.load-more__button {
  background-color: #ffffff;
  border: 1px solid #000000;
  color: #000000;
  padding: 12px 60px;
  font-size: 16px;
  font-family: "Inter", sans-serif;
  cursor: pointer;
  transition: all 0.3s ease;
  outline: none;
  margin: auto;
  display: block;
}

.load-more__button:hover {
  background-color: #000000;
  color: #ffffff;
}
</style>
