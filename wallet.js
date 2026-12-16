// wallet.js — Single Main Balance source for all Betx pages
(function () {
  const STORAGE_KEY = 'betx_main_balance';
  const DEFAULT_BALANCE = 2011.30;

  function readBalance() {
    const raw = parseFloat(localStorage.getItem(STORAGE_KEY));
    if (isNaN(raw)) {
      localStorage.setItem(STORAGE_KEY, DEFAULT_BALANCE.toFixed(2));
      return DEFAULT_BALANCE;
    }
    return raw;
  }

  function formatINR(amount) {
    return Number(amount).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  function refreshAllDisplays(amount = readBalance()) {
    const targets = document.querySelectorAll(
      '#mainBalance, #balanceDisplay, #balance, [data-main-balance]'
    );
    targets.forEach((el) => {
      el.textContent = formatINR(amount);
    });
    window.dispatchEvent(new CustomEvent('betx:balanceChanged', { detail: amount }));
  }

  function writeBalance(amount) {
    const clean = Math.max(0, Number(amount));
    localStorage.setItem(STORAGE_KEY, clean.toFixed(2));
    refreshAllDisplays(clean);
    return clean;
  }

  window.BetxWallet = {
    getBalance: readBalance,
    setBalance: writeBalance,
    add(amount) {
      return writeBalance(readBalance() + Number(amount));
    },
    deduct(amount) {
      const current = readBalance();
      if (Number(amount) > current) return false;
      writeBalance(current - Number(amount));
      return true;
    },
    reset(amount = DEFAULT_BALANCE) {
      return writeBalance(amount);
    }
  };

  document.addEventListener('DOMContentLoaded', () => refreshAllDisplays());
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY) {
      refreshAllDisplays(parseFloat(event.newValue || '0'));
    }
  });
})();
