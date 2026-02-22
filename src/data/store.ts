import { products as defaultProducts, Product } from './products';

const STORAGE_KEY = 'vinc_sneakers_products';

export function getProducts(): Product[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
            return JSON.parse(raw) as Product[];
        }
    } catch (_) {
        // fallthrough to seed
    }
    // Seed from defaults on first load
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultProducts));
    return defaultProducts;
}

export function saveProducts(products: Product[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

export function resetToDefaults(): Product[] {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultProducts));
    return defaultProducts;
}
