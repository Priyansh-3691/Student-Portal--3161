import { installDeveloperToolsGuard } from './9c5e1b7a.js';

function signOutForSecurityNotice() {
  try { sessionStorage.setItem('mgm-security-notice-signout', '1'); } catch { /* continue to notice */ }
  try { localStorage.removeItem('mgm-portal-auth'); } catch { /* continue to notice */ }
  try { sessionStorage.removeItem('mgm-portal-auth'); } catch { /* continue to notice */ }
}

installDeveloperToolsGuard(signOutForSecurityNotice);
