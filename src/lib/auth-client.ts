// The single place the UI talks to authentication. Today the backend does not exist,
// so every call reports "not connected". In the backend phase, replace the bodies with
// fetch() calls to the Express API (httpOnly cookie session) and the forms keep working.
export type AuthResult = { ok: true } | { ok: false; message: string };

const NOT_CONNECTED: AuthResult = {
  ok: false,
  message: "Accounts are not connected yet, so nothing was saved. Sign-in switches on in the backend phase.",
};

export async function signIn(_: { identifier: string; password: string }): Promise<AuthResult> { return NOT_CONNECTED; }
export async function register(_: { name: string; mobile: string; email: string; password: string }): Promise<AuthResult> { return NOT_CONNECTED; }
export async function requestPasswordReset(_: { email: string }): Promise<AuthResult> { return NOT_CONNECTED; }
export async function trackOrder(_: { orderId: string; contact: string }): Promise<AuthResult> {
  return { ok: false, message: "Order tracking is not connected yet. It switches on once orders are stored in the backend." };
}
export async function sendContactMessage(_: Record<string, string>): Promise<AuthResult> {
  return { ok: false, message: "Messages are not connected yet, so nothing was sent. Please use the contact details on this page for now." };
}
export async function saveAccountChange(): Promise<AuthResult> {
  return { ok: false, message: "Saving is not connected yet. Account changes switch on in the backend phase." };
}
export async function requestDownload(): Promise<AuthResult> {
  return { ok: false, message: "Secure download links are created by the backend after payment is verified, so downloads are not connected yet." };
}
