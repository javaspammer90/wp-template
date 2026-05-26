// Define types for window.wpApiSettings which is injected by functions.php
declare global {
  interface Window {
    wpApiSettings?: {
      root: string;
      nonce: string;
      theme_uri: string;
    };
  }
}

const getApiRoot = (): string => {
  if (window.wpApiSettings) {
    return window.wpApiSettings.root;
  }
  // Fallback for development if REST API is elsewhere
  return '/wp-json';
};

const getNonce = (): string | null => {
  if (window.wpApiSettings) {
    return window.wpApiSettings.nonce;
  }
  return null;
};

export const getThemeUri = (): string => {
  if (window.wpApiSettings) {
    return window.wpApiSettings.theme_uri;
  }
  return '';
};

export async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const root = getApiRoot();
  const nonce = getNonce();

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };

  if (nonce) {
    headers['X-WP-Nonce'] = nonce;
  }

  const response = await fetch(`${root}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let errorMessage = `HTTP Error: ${response.status}`;
    try {
      const errBody = await response.json();
      if (errBody && errBody.message) {
        errorMessage = errBody.message;
      }
    } catch {
      // ignore
    }
    throw new Error(errorMessage);
  }

  return response.json() as Promise<T>;
}
