export async function getProducts() {
  await new Promise(r => setTimeout(r, 300))
  return [
    { id: 1, nombre: 'Mouse',   precio: 15.5 },
    { id: 2, nombre: 'Teclado', precio: 25.00 },
    { id: 3, nombre: 'Monitor', precio: 199.99 }
  ]
}
