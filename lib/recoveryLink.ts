type RecoveryUrlHandler = (url: string) => void;

let pendingRecoveryUrl: string | null = null;
let activeHandler: RecoveryUrlHandler | null = null;

export function publishRecoveryUrl(url: string) {
  if (activeHandler) {
    activeHandler(url);
  } else {
    // Preserve the URL if the reset screen hasn't mounted yet.
    pendingRecoveryUrl = url;
  }
}

export function subscribeToRecoveryUrl(handler: RecoveryUrlHandler) {
  activeHandler = handler;

  // Deliver a URL that arrived before the screen mounted.
  if (pendingRecoveryUrl) {
    const url = pendingRecoveryUrl;
    pendingRecoveryUrl = null;
    handler(url);
  }

  return () => {
    if (activeHandler === handler) {
      activeHandler = null;
    }
  };
}