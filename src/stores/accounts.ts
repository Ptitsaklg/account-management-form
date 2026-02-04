import { ref } from 'vue';
import { defineStore } from 'pinia';
import type { Account } from '@/types/account';

const STORAGE_KEY = 'accounts';

export const useAccountsStore = defineStore('accounts', () => {
  const accounts = ref<Account[]>([]);

  function load() {
    const accountsJson = localStorage.getItem(STORAGE_KEY);
    if (accountsJson) {
      accounts.value = JSON.parse(accountsJson);
    }
  }

  function saveToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts.value));
  }

  function addAccount() {
    accounts.value.push({
      id: crypto.randomUUID(),
      labels: [],
      type: 'LOCAL',
      login: '',
      password: '',
    });
    saveToStorage();
  }

  function updateAccount(account: Account) {
    const index = accounts.value.findIndex(a => a.id === account.id);
    if (index !== -1) {
      accounts.value[index] = account;
      saveToStorage();
    }
  }

  function removeAccount(id: string) {
    accounts.value = accounts.value.filter(a => a.id !== id);
    saveToStorage();
  }

  return {
    accounts,
    load,
    addAccount,
    updateAccount,
    removeAccount,
  };
});
