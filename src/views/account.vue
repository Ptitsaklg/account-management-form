<script setup lang="ts">
import { onMounted } from 'vue';
import { useAccountsStore } from '@/stores/accounts';
import AccountItem from '@/components/AccountItem.vue';

const store = useAccountsStore();

onMounted(() => {
  store.load();
});
</script>

<template>
  <div class="page">
    <div class="container">
      <div class="header">
        <strong class="header-title">Учетные записи</strong>
        <button
          class="header-add-btn"
          @click="store.addAccount"
          aria-label="Добавить учетную запись"
        >
          +
        </button>
      </div>

      <div class="hint">
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle
            cx="10"
            cy="10"
            r="9"
            stroke="currentColor"
            stroke-width="2"
          />
          <path
            d="M10 6.5
               C11.1 6.5 12 7.3 12 8.3
               C12 9.2 11.4 9.7 10.8 10.1
               C10.3 10.4 10 10.7 10 11.5"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          />
          <circle cx="10" cy="14.5" r="1" fill="currentColor" />
        </svg>

        <p class="hint-text">
          Для указания нескольких меток для одной пары логин/пароль используйте
          разделитель <b>;</b>
        </p>
      </div>

      <div v-if="store.accounts.length" class="accounts-head">
        <div>Метки</div>
        <div>Тип записи</div>
        <div>Логин</div>
        <div>Пароль</div>
        <div></div>
      </div>

      <AccountItem
        v-for="account in store.accounts"
        :key="account.id"
        :account="account"
        @update="store.updateAccount"
        @remove="store.removeAccount"
      />
    </div>
  </div>

  <!-- <pre class="debug">
  {{ JSON.stringify(store.accounts, null, 2) }}
  </pre> -->
</template>


<style scoped>
.page {
  width: 100%;
}

.container {
  max-width: 72rem;
  margin: 0 auto;
  padding: 1.5rem 1rem;
}

.header {
  display: flex;
  align-items: center;
  gap: 1.25rem;
}

.header-title {
  font-weight: 700;
  font-size: 1.25rem;
  line-height: 1.3;
}

.header-add-btn {
  width: 2.25rem;
  height: 2.25rem;
  border: 1px solid #b2c6e1;
  border-radius: 0.25rem;
  font-size: 1.5rem;
  cursor: pointer;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.header-add-btn:hover {
  color: #2b6cb0;
}

.hint {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
  padding: 0.5rem;
  background-color: #e4edf6;
  border-radius: 0.25rem;
  color: #4a5568;
}

.hint-text {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.5;
}

.accounts-head {
  display: grid;
  grid-template-columns: 2fr 1fr 2fr 2fr 2.25rem;
  gap: 0.5rem;
  margin-top: 1rem;
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
  color: #9ea7b5;
}

/* Удалить debug */
/* .debug {
  margin-top: 2rem;
  padding: 1rem;
  background: #f7fafc;
  border: 1px dashed #cbd5e0;
  font-size: 0.75rem;
  color: #2d3748;
  overflow: auto;
} */
</style>
