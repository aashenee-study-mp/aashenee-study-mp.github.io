(function () {
  // 1. Silent Auto-Update (No green banner)
  if ('serviceWorker' in navigator) {
    let refreshing = false;

    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (refreshing) return;
      refreshing = true;
      if (!sessionStorage.getItem('aashenee_reloaded_v42')) {
        sessionStorage.setItem('aashenee_reloaded_v42', '1');
        window.location.reload();
      }
    });

    window.addEventListener('load', function () {
      navigator.serviceWorker
        .register('./sw.js')
        .then(function (reg) {
          reg.update();
          window.addEventListener('online', function () {
            reg.update();
          });
        })
        .catch(function () {});
    });
  }

  // 2. Auto-load Digital Document Vault without editing index.html
  function loadDocVault() {
    if (document.getElementById('aashenee-doc-vault-script')) return;
    var s = document.createElement('script');
    s.id = 'aashenee-doc-vault-script';
    s.src = './doc_vault.js?v=4.2';
    s.defer = true;
    document.body.appendChild(s);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadDocVault);
  } else {
    loadDocVault();
  }
})();
