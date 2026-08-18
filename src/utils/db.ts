/**
 * IndexedDB storage layer for durable, multi-megabyte persistence.
 * Guarantees that uploaded images and product data remain completely intact across browser refreshes,
 * without running into localStorage 5MB quota constraints.
 */

import { Product, Category, BusinessSettings, AdminUser } from '../types';

const DB_NAME = 'ChinaOnlineBD_Wholesale_DB_v3';
const DB_VERSION = 1;

const STORES = {
  PRODUCTS: 'products',
  CATEGORIES: 'categories',
  SETTINGS: 'settings',
  ADMINS: 'admins',
};

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB not supported in this environment'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORES.PRODUCTS)) {
        db.createObjectStore(STORES.PRODUCTS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORES.CATEGORIES)) {
        db.createObjectStore(STORES.CATEGORIES, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORES.SETTINGS)) {
        db.createObjectStore(STORES.SETTINGS, { keyPath: 'key' });
      }
      if (!db.objectStoreNames.contains(STORES.ADMINS)) {
        db.createObjectStore(STORES.ADMINS, { keyPath: 'id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function dbGetAllProducts(): Promise<Product[] | null> {
  try {
    const db = await openDatabase();
    return new Promise((resolve) => {
      const transaction = db.transaction(STORES.PRODUCTS, 'readonly');
      const store = transaction.objectStore(STORES.PRODUCTS);
      const request = store.getAll();
      request.onsuccess = () => {
        const result = request.result;
        resolve(Array.isArray(result) && result.length > 0 ? (result as Product[]) : null);
      };
      request.onerror = () => resolve(null);
    });
  } catch (err) {
    console.warn('IndexedDB unavailable for reading products, falling back', err);
    return null;
  }
}

export async function dbSaveAllProducts(products: Product[]): Promise<void> {
  try {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORES.PRODUCTS, 'readwrite');
      const store = transaction.objectStore(STORES.PRODUCTS);
      store.clear();
      for (const p of products) {
        store.put(p);
      }
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
    });
  } catch (err) {
    console.error('Failed to save products to IndexedDB:', err);
  }
}

export async function dbGetAllCategories(): Promise<Category[] | null> {
  try {
    const db = await openDatabase();
    return new Promise((resolve) => {
      const transaction = db.transaction(STORES.CATEGORIES, 'readonly');
      const store = transaction.objectStore(STORES.CATEGORIES);
      const request = store.getAll();
      request.onsuccess = () => {
        const result = request.result;
        resolve(Array.isArray(result) && result.length > 0 ? (result as Category[]) : null);
      };
      request.onerror = () => resolve(null);
    });
  } catch (err) {
    console.warn('IndexedDB unavailable for reading categories', err);
    return null;
  }
}

export async function dbSaveAllCategories(categories: Category[]): Promise<void> {
  try {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORES.CATEGORIES, 'readwrite');
      const store = transaction.objectStore(STORES.CATEGORIES);
      store.clear();
      for (const c of categories) {
        store.put(c);
      }
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
    });
  } catch (err) {
    console.error('Failed to save categories to IndexedDB:', err);
  }
}

export async function dbGetSettings(): Promise<BusinessSettings | null> {
  try {
    const db = await openDatabase();
    return new Promise((resolve) => {
      const transaction = db.transaction(STORES.SETTINGS, 'readonly');
      const store = transaction.objectStore(STORES.SETTINGS);
      const request = store.get('main_settings');
      request.onsuccess = () => {
        if (request.result && request.result.value) {
          resolve(request.result.value as BusinessSettings);
        } else {
          resolve(null);
        }
      };
      request.onerror = () => resolve(null);
    });
  } catch (err) {
    console.warn('IndexedDB unavailable for reading settings', err);
    return null;
  }
}

export async function dbSaveSettings(settings: BusinessSettings): Promise<void> {
  try {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORES.SETTINGS, 'readwrite');
      const store = transaction.objectStore(STORES.SETTINGS);
      store.put({ key: 'main_settings', value: settings });
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
    });
  } catch (err) {
    console.error('Failed to save settings to IndexedDB:', err);
  }
}

export async function dbGetAdmins(): Promise<AdminUser[] | null> {
  try {
    const db = await openDatabase();
    return new Promise((resolve) => {
      const transaction = db.transaction(STORES.ADMINS, 'readonly');
      const store = transaction.objectStore(STORES.ADMINS);
      const request = store.getAll();
      request.onsuccess = () => {
        const result = request.result;
        resolve(Array.isArray(result) && result.length > 0 ? (result as AdminUser[]) : null);
      };
      request.onerror = () => resolve(null);
    });
  } catch (err) {
    return null;
  }
}

export async function dbSaveAdmins(admins: AdminUser[]): Promise<void> {
  try {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORES.ADMINS, 'readwrite');
      const store = transaction.objectStore(STORES.ADMINS);
      store.clear();
      for (const a of admins) {
        store.put(a);
      }
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
    });
  } catch (err) {
    console.error('Failed to save admins to IndexedDB:', err);
  }
}

export async function dbClearAll(): Promise<void> {
  try {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORES.PRODUCTS, STORES.CATEGORIES, STORES.SETTINGS, STORES.ADMINS], 'readwrite');
      transaction.objectStore(STORES.PRODUCTS).clear();
      transaction.objectStore(STORES.CATEGORIES).clear();
      transaction.objectStore(STORES.SETTINGS).clear();
      transaction.objectStore(STORES.ADMINS).clear();
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
    });
  } catch (err) {
    console.error('Failed to clear IndexedDB:', err);
  }
}
