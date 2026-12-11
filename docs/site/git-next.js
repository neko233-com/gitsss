'use strict';

function detectPlatform(browser) {
  const {userAgent, userAgentData, platform, maxTouchPoints} = browser;
  const reportedPlatform = userAgentData?.platform || platform;
  if (/Android|CrOS|iPhone|iPad|iPod|Mobile/i.test(userAgent)
    || /^(?:Android|Chrome OS|iOS)$/i.test(reportedPlatform)
    || (platform === 'MacIntel' && maxTouchPoints > 1)) return;

  if (/^win/i.test(reportedPlatform) || /Windows NT/i.test(userAgent)) return 'windows';
  if (/^mac/i.test(reportedPlatform) || /Macintosh/i.test(userAgent)) return 'macos';
  if (/^linux/i.test(reportedPlatform) || /Linux/i.test(userAgent)) return 'linux';
}

function detectLegacyArchitecture(browser) {
  const signals = `${browser.userAgent} ${browser.platform}`;
  if (/\b(?:ARM64|aarch64)\b/i.test(signals)) return 'arm64';
  if (/\b(?:ARM|armv[5-8]\w*|i[3-6]86)\b/i.test(signals)) return 'unsupported';
  // Browsers can report MacIntel or Linux x86_64 even when the CPU is ARM64.
}

function highlightDownload(os, architecture) {
  const panel = document.getElementById(os);
  for (const button of panel.querySelectorAll('.button')) {
    button.classList.toggle('button-primary', button.id === `${os}-${architecture}`);
  }
  if (os === 'windows') {
    document.getElementById('windows-note').textContent = architecture === 'x64'
      ? '系统级安装 · 需要管理员权限 · 未签名'
      : '此版本仅提供 x64 系统级 MSI，你的设备架构没有对应的原生安装包。';
  }
}

async function recommendArchitecture(os) {
  if (!os) return;
  const legacy = detectLegacyArchitecture(navigator);
  highlightDownload(os, legacy || (os === 'windows' ? 'x64' : ''));
  try {
    const hints = await navigator.userAgentData?.getHighEntropyValues(['architecture', 'bitness']);
    if (!hints?.architecture || !hints.bitness) return;
    let architecture = 'unsupported';
    if (hints.bitness === '64') {
      if (hints.architecture === 'arm') architecture = 'arm64';
      if (hints.architecture === 'x86') architecture = 'x64';
    }
    highlightDownload(os, architecture);
  } catch {
    // Legacy signals remain available if the browser denies access to client hints.
  }
}

const platformTabs = document.querySelector('.platform-tabs');
if (platformTabs) {
  const tabs = Array.from(platformTabs.querySelectorAll('a'));
  const panels = tabs.map(tab => document.getElementById(tab.hash.slice(1)));

  function selectTab(selectedIndex) {
    tabs.forEach((tab, index) => {
      const active = index === selectedIndex;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[index].hidden = !active;
    });
  }

  platformTabs.setAttribute('role', 'tablist');
  tabs.forEach((tab, index) => {
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panels[index].id);
    panels[index].setAttribute('role', 'tabpanel');
    tab.addEventListener('click', event => {
      event.preventDefault();
      selectTab(index);
    });
    tab.addEventListener('keydown', event => {
      let next = index;
      switch (event.key) {
        case 'ArrowLeft': next = (index + tabs.length - 1) % tabs.length; break;
        case 'ArrowRight': next = (index + 1) % tabs.length; break;
        case 'Home': next = 0; break;
        case 'End': next = tabs.length - 1; break;
        case ' ': break;
        default: return;
      }
      event.preventDefault();
      selectTab(next);
      tabs[next].focus();
    });
  });

  const os = detectPlatform(navigator);
  const requested = tabs.findIndex(tab => tab.hash === location.hash);
  const detected = panels.findIndex(panel => panel.id === os);
  selectTab(requested >= 0 ? requested : Math.max(0, detected));
  recommendArchitecture(os);
}

async function copyCommands(code) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(code.textContent);
    return;
  }
  // Intranet HTTP does not expose the Clipboard API.
  const selection = window.getSelection();
  const previous = selection.rangeCount ? selection.getRangeAt(0) : null;
  const range = document.createRange();
  range.selectNodeContents(code);
  selection.removeAllRanges();
  selection.addRange(range);
  try {
    if (!document.execCommand('copy')) throw new Error('Clipboard unavailable');
  } finally {
    selection.removeAllRanges();
    if (previous) selection.addRange(previous);
  }
}

for (const button of document.querySelectorAll('.copy-commands')) {
  button.hidden = false;
  const status = button.parentElement.querySelector('[role="status"]');
  const code = button.parentElement.querySelector('code');
  button.addEventListener('click', async () => {
    try {
      await copyCommands(code);
      status.textContent = '已复制';
    } catch {
      status.textContent = '请选中命令手动复制';
    }
  });
}
