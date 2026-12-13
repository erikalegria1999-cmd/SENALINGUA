/** Utilidades DOM — consultas cortas al árbol del documento. */

export const q = (root, selector) => root.querySelector(selector);
export const qAll = (root, selector) => root.querySelectorAll(selector);

export function requireEl(root, selector) {
  const el = root.querySelector(selector);
  if (!el) throw new Error(`Element not found: ${selector}`);
  return el;
}
