import site from '@/theme.config';

const localStorageKey = site.base ? `${ site.base }:` : '';

function setLocalStorageItem(key, value) {
  localStorage.setItem(localStorageKey + key, value);
}

function getLocalStorageItem(key) {
  return localStorage.getItem(localStorageKey + key);
}

const ls = {
  setItem: setLocalStorageItem,
  getItem: getLocalStorageItem,
};

export { setLocalStorageItem, getLocalStorageItem };
export default ls;
