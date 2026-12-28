import { useSyncExternalStore } from "react";

const noop = () => () => {};
let cache: boolean | undefined;

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

const snapshot = () => (cache ??= hasWebGL());

/** Serverda null (yuklanish holati), brauzerda WebGL mavjudligi — gidratsiya nomuvofiqligisiz. */
export function useWebGL(): boolean | null {
  return useSyncExternalStore(noop, snapshot, () => null);
}
