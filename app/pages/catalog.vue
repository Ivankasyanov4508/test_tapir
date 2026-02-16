<template>
  <div class="catalog-page">
    <h1 class="catalog-title">каталог</h1>
    <div class="catalog-grid">
      <ProductCard
        v-for="product in listProducts"
        :key="product.id"
        :image="product.image"
        :name="product.name"
        :price="product.price"
      />
    </div>
    <template v-if="error"> Произошла ошибка, попробуйте позже </template>
    <Button @click="nextPage" :pending="pending" :text="btnText" />
  </div>
</template>

<script setup lang="ts">
import type { Product } from "~/types/index";
const options = reactive({ page: 1, limit: 10 });
const { data, error, pending, refresh } = await useFetchProductCard(options);
const btnText = ref("Показать еще");
const listProducts = ref<Product[]>([]);
watchEffect(() => {
  if (error.value) {
    btnText.value = "Повторить";
    return;
  } else if (data.value?.products) {
    listProducts.value.push(...data.value.products);
  }
});
function nextPage() {
  options.page++;
  refresh();
}
</script>

<style scoped lang="scss">
.catalog-page {
  display: flex;
  flex-direction: column;
}
.catalog-title {
  font-weight: 500;
  font-size: 42px;
  line-height: 110%;
  text-transform: uppercase;
  text-align: center;
  margin-top: 100px;
}
.catalog-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
  padding: 110px 60px;
}
@media (max-width: 960px) {
  .catalog-page {
    .catalog-grid {
      padding: 40px 20px;
    }
    .catalog-title {
      margin-top: 20px;
    }
    .catalog-grid {
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    }
  }
}
</style>
