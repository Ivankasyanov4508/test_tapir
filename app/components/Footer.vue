<template>
  <footer class="footer">
    <div class="footer__container">
      <div class="footer__column">
        <h3 class="footer__title">Каталог</h3>
        <ul class="footer__list">
          <li class="footer__item">
            <a href="#" class="footer__link">Все бренды</a>
          </li>
          <li class="footer__item">
            <a href="#" class="footer__link">Nike</a>
          </li>
          <li class="footer__item">
            <a href="#" class="footer__link">Adidas</a>
          </li>
          <li class="footer__item">
            <a href="#" class="footer__link">Puma</a>
          </li>
          <li class="footer__item">
            <a href="#" class="footer__link">New Balance</a>
          </li>
        </ul>
      </div>

      <div class="footer__column">
        <h3 class="footer__title">Помощь</h3>
        <ul class="footer__list">
          <li class="footer__item">
            <a href="#" class="footer__link">Доставка</a>
          </li>
          <li class="footer__item">
            <a href="#" class="footer__link">Заказ и оплата</a>
          </li>
          <li class="footer__item">
            <a href="#" class="footer__link">Обмен и Возврат</a>
          </li>
          <li class="footer__item">
            <a href="#" class="footer__link">F. A. Q.</a>
          </li>
        </ul>
      </div>

      <div class="footer__column">
        <h3 class="footer__title">Информация</h3>
        <ul class="footer__list">
          <li class="footer__item">
            <a href="#" class="footer__link">Преимущества</a>
          </li>
          <li class="footer__item">
            <a href="#" class="footer__link">Гарантия и безопасность</a>
          </li>
          <li class="footer__item">
            <a href="#" class="footer__link">Индивидуальный заказ</a>
          </li>
          <li class="footer__item">
            <a href="#" class="footer__link">Акции</a>
          </li>
        </ul>
      </div>

      <div class="footer__column">
        <h3 class="footer__title">Компания</h3>
        <ul class="footer__list">
          <li class="footer__item">
            <a href="#" class="footer__link">О нас</a>
          </li>
          <li class="footer__item">
            <a href="#" class="footer__link">Блог</a>
          </li>
          <li class="footer__item">
            <a href="#" class="footer__link">Отзывы</a>
          </li>
          <li class="footer__item">
            <a href="#" class="footer__link">Контакты</a>
          </li>
        </ul>
      </div>
    </div>
  </footer>
</template>

<script lang="ts" setup></script>

<style scoped>
.footer {
  background-color: #000000;
  color: #ffffff;
  padding: 40px 60px;
  font-family:
    "Inter", sans-serif; /* Assuming a standard font, can be adjusted */
  margin-top: 90px;
}

.footer__container {
  margin: 0 auto;
  display: flex;
  flex-direction: column;
}

.footer__column {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.footer__title {
  font-size: 14px;
  color: #808080; /* Grey color for titles */
  margin: 0;
  font-weight: 400;
}

.footer__list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.footer__item {
  line-height: 1.2;
}

.footer__link {
  color: #ffffff;
  text-decoration: none;
  font-size: 14px;
  transition: opacity 0.2s ease;
}

.footer__link:hover {
  opacity: 0.7;
}

/* Desktop styles */
@media (min-width: 768px) {
  .footer__container {
    flex-direction: row;
    justify-content: space-between;
    padding: 60px 0;
    column-gap: max(30px, 22%);
  }
}
</style>
