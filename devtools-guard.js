let guardInstalled = false;

export function installDeveloperToolsGuard(signOutForSecurityNotice) {
  try {
    if (window !== window.top && window.top.__mgmDeveloperToolsGuardInstalled) return;
  } catch { /* continue with a local guard in a cross-origin embedding */ }
  if (guardInstalled) return;
  guardInstalled = true;
  if (window === window.top) window.__mgmDeveloperToolsGuardInstalled = true;

  let redirectStarted = false;
  let largeWindowDifferenceCount = 0;
  const guardedWindows = new WeakSet();

  function isDeveloperToolsShortcut(event) {
    const key = String(event.key || '').toLowerCase();
    const code = String(event.code || '').toLowerCase();
    const mac = /mac|iphone|ipad/i.test(navigator.platform || '');
    const modifier = mac ? event.metaKey && event.altKey : event.ctrlKey && event.shiftKey;
    return key === 'f12' || code === 'f12'
      || (modifier && (['i', 'j', 'c'].includes(key) || ['keyi', 'keyj', 'keyc'].includes(code)))
      || (!mac && event.ctrlKey && event.shiftKey && (key === 'k' || code === 'keyk'));
  }

  async function redirectForDeveloperTools() {
    if (redirectStarted) return;
    redirectStarted = true;

    try {
      await Promise.race([
        signOutForSecurityNotice(),
        new Promise((resolve) => window.setTimeout(resolve, 700))
      ]);
    } catch (error) {
      console.warn('Security notice sign-out did not complete:', error?.message || error);
    }

    const noticeUrl = new URL('developer-mode.html', window.location.href).href;
    try { window.top.location.replace(noticeUrl); }
    catch { window.location.replace(noticeUrl); }
  }

  function handleDeveloperToolsShortcut(event) {
    if (!isDeveloperToolsShortcut(event)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    void redirectForDeveloperTools();
  }

  function guardWindow(targetWindow) {
    if (!targetWindow || guardedWindows.has(targetWindow)) return;
    try {
      // Keyboard shortcuts from the portal's same-origin iframe do not bubble
      // to the shell window, so listen in both browsing contexts.
      void targetWindow.location.href;
      targetWindow.addEventListener('keydown', handleDeveloperToolsShortcut, true);
      guardedWindows.add(targetWindow);
    } catch { /* Ignore cross-origin frames. */ }
  }

  guardWindow(window);
  document.querySelectorAll('iframe').forEach((frame) => {
    frame.addEventListener('load', () => guardWindow(frame.contentWindow));
    guardWindow(frame.contentWindow);
  });
  window.addEventListener('load', (event) => {
    if (event.target instanceof HTMLIFrameElement) guardWindow(event.target.contentWindow);
  }, true);

  // Best-effort detection for docked DevTools. Resize catches the opening
  // transition immediately; the short poll also catches browser-specific
  // layout changes that do not dispatch resize consistently.
  function inspectWindowSize() {
    const widthGap = Math.abs(window.outerWidth - window.innerWidth);
    const heightGap = Math.abs(window.outerHeight - window.innerHeight);
    if (widthGap > 160 || heightGap > 200) largeWindowDifferenceCount += 1;
    else largeWindowDifferenceCount = 0;

    if (largeWindowDifferenceCount >= 2) void redirectForDeveloperTools();
  }

  window.addEventListener('resize', inspectWindowSize, { passive: true });
  inspectWindowSize();
  window.setInterval(inspectWindowSize, 100);
}
