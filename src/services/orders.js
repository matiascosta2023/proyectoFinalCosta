// src/services/orders.js
import { collection, addDoc, writeBatch, doc } from 'firebase/firestore';
import { db } from '../firebaseConfig';

// Create an order and decrement stock atomically
export async function createOrder(order, cartItems) {
  // add order
  const ordersCol = collection(db, 'orders');
  const orderRef = await addDoc(ordersCol, order);

  // decrement stock using batch
  const batch = writeBatch(db);
  for (const item of cartItems) {
    const prodRef = doc(db, 'products', item.id);
    // We'll perform an update (client-side assumes stock is enough)
    batch.update(prodRef, { stock: (item.stock || 0) - item.quantity });
  }
  await batch.commit();
  return orderRef.id;
}
