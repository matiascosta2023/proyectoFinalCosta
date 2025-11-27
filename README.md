

## Instrucciones que agregué (integración Firebase y seed)

He preparado integración con Firebase real y un conjunto de utilidades. Pasos para dejar todo funcionando:

1. Copiá `.env.example` a `.env` en la raíz del proyecto y completá con tus claves de Firebase, o dejá las claves incrustadas en `src/firebaseConfig.js` (no recomendado para repositorios públicos).
2. Instalá dependencias:
   ```
   npm install
   ```
   Si no tenés `firebase` en package.json, instalalo:
   ```
   npm install firebase dotenv
   ```
3. Para poblar Firestore con productos de ejemplo (solo hacerlo una vez):
   ```
   node ./scripts/seedFirestore.js
   ```
   Esto creará la colección `products` en tu proyecto de Firebase con ~12 productos.
4. Ejecutá la app:
   ```
   npm start
   ```

Archivos clave añadidos:
- `src/firebaseConfig.js` - inicializa Firebase y exporta `db`
- `src/services/products.js` - funciones para leer y seedear productos
- `src/services/orders.js` - función para crear orden y decrementar stock
- `src/context/CartContext.js` - carrito con persistencia y `purchase` que usa orders.js
- `src/data/sampleProducts.json` - productos de ejemplo
- `scripts/seedFirestore.js` - script para cargar productos en Firestore


# Nota: Reemplazo de mock por Firestore
Se reemplazó el servicio local `productService.js` por `src/services/products.js` que usa Firestore.


## Documentación breve (entrega)

Proyecto Final - Frontend e-commerce con React (Vite)

- Cómo instalar:
  1. Clonar el repositorio
  2. Copiar `.env.example` a `.env` y completar las variables de Firebase (si aplica)
  3. `npm install`
  4. `npm start` o `npm run dev`

- Descripción rápida:
  - SPA creada con React + React Router.
  - Estado del carrito manejado con Context.
  - Firestore para productos y órdenes.
  - Rutas principales: `/` (catálogo), `/category/:category`, `/item/:id`, `/cart`, `/checkout`.

- Nota:
  Si usaste variables de entorno para Firebase, envíalas al profesor. Si no, el proyecto incluye valores por defecto (solo para desarrollo).

