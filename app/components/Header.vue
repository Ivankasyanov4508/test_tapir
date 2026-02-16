<template>
  <div class="header">
    <img class="logo" src="/logo.png" alt="" />
    <Nav class="mobile_hidden" />
    <img class="menu mobile_visible" src="~/assets/icons/menu.svg" alt="menu" />
  </div>
</template>

<script lang="ts" setup></script>

<style lang="scss">
.header {
  display: flex;
  align-items: center;
}
.logo {
  margin-left: 0;
}
.mobile_hidden {
  display: block;
}
.mobile_visible {
  display: none;
}
@media (max-width: 960px) {
  .header {
    justify-content: space-between;
  }
  .mobile_hidden {
    display: none !important;
  }
  .mobile_visible {
    display: block !important;
  }
}
</style>
