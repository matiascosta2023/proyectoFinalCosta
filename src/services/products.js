// src/services/products.js
import { collection, getDocs, getDoc, doc, query, where, addDoc } from 'firebase/firestore';
import { db } from '../firebaseConfig';

// Fetch all products
export async function getProducts() {
  const col = collection(db, 'products');
  const snap = await getDocs(col);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

// Fetch product by id
export async function getProductById(id) {
  const ref = doc(db, 'products', id);
  const snap = await getDoc(ref);
  if (!snap.exists()) throw new Error('Product not found');
  return { id: snap.id, ...snap.data() };
}

// Fetch products by category
export async function getProductsByCategory(category) {
  const col = collection(db, 'products');
  const q = query(col, where('category', '==', category));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

// Seed products (call once manually)
export async function seedProducts(productsArray) {
  const col = collection(db, 'products');
  const created = [];
  for (const p of productsArray) {
    const docRef = await addDoc(col, p);
    created.push({ id: docRef.id, ...p });
  }
  return created;
}
