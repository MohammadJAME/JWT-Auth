export function setCookie(name, value, expiresAt) {
  const expires = new Date(expiresAt).toUTCString();
  document.cookie = `${name}=${value}; expires=${expires}; path=/`;
}

export function getCookie(name) {
  return document.cookie
    .split("; ")
    .find((row) => row.startsWith(name + "="))
    ?.split("=")[1];
}

export function deleteCookie(name) {
  document.cookie = `${name}=; Max-Age=0; path=/`;
}
