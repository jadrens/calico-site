export const DEBUG_INFO_KEY = "site-debug-info";

export function readDebugInfoEnabled(): boolean {
  try {
    return localStorage.getItem(DEBUG_INFO_KEY) === "true";
  } catch {
    return false;
  }
}

export function writeDebugInfoEnabled(enabled: boolean): boolean {
  try {
    localStorage.setItem(DEBUG_INFO_KEY, String(enabled));
    return true;
  } catch {
    return false;
  }
}
