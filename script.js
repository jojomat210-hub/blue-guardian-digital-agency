const themeToggle = document.querySelector('.theme-toggle');
const themeLabel = document.querySelector('.theme-label');
const themeMeta = document.querySelector('meta[name="theme-color"]');
const copyLinkButton = document.querySelector('.copy-link');
const shareStatus = document.querySelector('.share-status');
let shareStatusTimeout;

function setTheme(theme) {
  const isDark = theme === 'dark';
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} mode`);
  themeLabel.textContent = isDark ? 'Light mode' : 'Dark mode';
  themeMeta.setAttribute('content', isDark ? '#211b17' : '#faf7f2');
}

setTheme(document.documentElement.dataset.theme);
themeToggle.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('blue-guardian-theme', nextTheme);
  setTheme(nextTheme);
});

copyLinkButton.addEventListener('click', async () => {
  const shareUrl = new URL(window.location.href);
  shareUrl.hash = '';
  shareUrl.search = '';

  try {
    if (!navigator.clipboard?.writeText) {
      throw new Error('Clipboard access is unavailable in this browser.');
    }
    await navigator.clipboard.writeText(shareUrl.href);
    shareStatus.textContent = 'Website link copied. It’s ready to share!';
  } catch {
    shareStatus.textContent = 'Could not copy the link. Please copy the address from your browser bar.';
  }

  shareStatus.classList.add('visible');
  clearTimeout(shareStatusTimeout);
  shareStatusTimeout = setTimeout(() => {
    shareStatus.classList.remove('visible');
  }, 4500);
});
