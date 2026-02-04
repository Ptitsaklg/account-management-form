<script setup lang="ts">
import { ref, reactive } from 'vue';
import type { Account } from '@/types/account';
import { parseLabels, stringifyLabels } from '@/utils/parseLabels';

const showPassword = ref(false);

const props = defineProps<{
  account: Account;
}>();

const emit = defineEmits<{
  (e: 'update', account: Account): void;
  (e: 'remove', id: string): void;
}>();

const form = reactive({
  labels: stringifyLabels(props.account.labels),
  type: props.account.type,
  login: props.account.login,
  password: props.account.password ?? '',
});

const errors = reactive({
  login: false,
  password: false,
});

function validate() {
  errors.login = !form.login || form.login.length > 100;
  errors.password = form.type === 'LOCAL' && (!form.password || form.password.length > 100);

  if (form.labels.length > 50) {
    return false;
  }

  return !errors.login && !errors.password;
}

function save() {
  if (!validate()) return;

  emit('update', {
    id: props.account.id,
    labels: parseLabels(form.labels),
    type: form.type,
    login: form.login,
    password: form.type === 'LOCAL' ? form.password : null,
  });
}

function onTypeChange() {
  if (form.type === 'LDAP') {
    form.password = '';
  }
  save();
}
</script>

<template>
  <div class="account-row">
    <input
      class="field"
      placeholder="Метка"
      v-model="form.labels"
      @blur="save"
      maxlength="50"
    />

    <select
      class="field"
      v-model="form.type"
      @change="onTypeChange"
    >
      <option value="LOCAL">Локальная</option>
      <option value="LDAP">LDAP</option>
    </select>

    <div class="credentials" :class="{ ldap: form.type === 'LDAP' }">
      <input
        class="field"
        placeholder="Логин"
        v-model="form.login"
        @blur="save"
        :class="{ error: errors.login }"
        maxlength="100"
        autocomplete="off"
      />

      <div class="password-field" v-show="form.type === 'LOCAL'">
        <input
          class="field"
          :type="showPassword ? 'text' : 'password'"
          placeholder="Пароль"
          v-model="form.password"
          @blur="save"
          :class="{ error: errors.password }"
          maxlength="100"
          autocomplete="new-password"
        />

        <button
          type="button"
          class="toggle-password"
          @click="showPassword = !showPassword"
          :aria-label="showPassword ? 'Скрыть пароль' : 'Показать пароль'"
        >
          <svg
            v-if="!showPassword"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2 12C4.5 7 7.5 5 12 5C16.5 5 19.5 7 22 12C19.5 17 16.5 19 12 19C7.5 19 4.5 17 2 12Z"
              stroke="currentColor"
              stroke-width="1.5"
            />
            <circle
              cx="12"
              cy="12"
              r="3"
              stroke="currentColor"
              stroke-width="1.5"
            />
          </svg>

          <svg
            v-else
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3 3L21 21"
              stroke="currentColor"
              stroke-width="1.5"
            />
            <path
              d="M2 12C4.5 7 7.5 5 12 5C14 5 15.8 5.4 17.3 6.3"
              stroke="currentColor"
              stroke-width="1.5"
            />
            <path
              d="M21.9 12C20.5 14.8 18.7 16.7 16.6 17.7"
              stroke="currentColor"
              stroke-width="1.5"
            />
          </svg>
        </button>
      </div>
    </div>

    <button
      class="remove-btn"
      @click="emit('remove', props.account.id)"
      aria-label="Удалить учетную запись"
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"

        aria-hidden="true"
      >
        <path
          d="M4 7H20M9 7V5C9 4.44772 9.44772 4 10 4H14C14.5523 4 15 4.44772 15 5V7M6 7L7 20C7
           20.5523 7.44772 21 8 21H16C16.5523 21 17 20.5523 17 20L18 7"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M10 11V17M14 11V17"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
        />
      </svg>
    </button>
  </div>
</template>

<style scoped>
.account-row {
  display: grid;
  grid-template-columns: 2fr 1fr 4fr 2.25rem;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.field {
  width: 100%;
  padding: 0.2rem 0.3rem;
  border: 1px solid #b2c6e1;
  border-radius: 0.25rem;
  font-size: 0.875rem;
  box-sizing: border-box;
  min-height: 2rem;
}

.password-field {
  position: relative;
  width: 100%;
}

.password-field .field {
  padding-right: 1.75rem;
}

.toggle-password {
  position: absolute;
  top: 50%;
  right: 0.4rem;
  transform: translateY(-50%);
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  color: #718096;
  display: flex;
  align-items: center;
  justify-content: center;
}

.toggle-password:hover {
  color: #2b6cb0;
}

.credentials {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
}

.credentials.ldap {
  grid-template-columns: 1fr;
}

.error {
  border-color: #e53e3e;
}

.remove-btn {
  width: 2rem;
  height: 2rem;
  padding: 0;
  background: none;
  border: none;
  cursor: pointer;
  color: #718096;
  display: flex;
  align-items: center;
  justify-content: center;
}

.remove-btn:hover {
  color: #c53030;
}
</style>

