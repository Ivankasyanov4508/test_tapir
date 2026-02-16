<template>
  <div>
    <Header />
    <div class="main">
      <slot />
    </div>
    <Footer />
  </div>
</template>

<style scoped>
.main {
  min-height: calc(100vh - 86px);
}
</style>
