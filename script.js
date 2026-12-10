const btnRegistrar = document.getElementById('btnRegistrar');

btnRegistrar.addEventListener('click', () => {
  try {
    const cliente = document.getElementById('cliente').value.trim();
    const producto = document.getElementById('producto').value.trim();
    const cantidad = Number(document.getElementById('cantidad').value);
    const precio = Number(document.getElementById('precio').value);

    if (!cliente || !producto || !cantidad || !precio) {
      throw new Error('Todos los campos son obligatorios.');
    }

    if (cantidad <= 0 || precio <= 0) {
      throw new Error('Cantidad y precio deben ser mayores que 0.');
    }

    const subtotal = cantidad * precio;
    const igv = subtotal * 0.18;
    let total = subtotal + igv;

    let descuentoAplicado = false;
    if (total > 200) {
      total = total - total * 0.10;
      descuentoAplicado = true;
    }

    const pedido = {
      cliente,
      producto,
      cantidad,
      precio,
      subtotal: subtotal.toFixed(2),
      igv: igv.toFixed(2),
      descuentoAplicado,
      total: total.toFixed(2)
    };

    console.log(JSON.stringify(pedido, null, 2));

  } catch (error) {
    console.log(error.message);
  }
});