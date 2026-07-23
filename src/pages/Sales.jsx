const saveSale = () => {
  if (
    !form.invoice ||
    !form.customer ||
    !form.product ||
    !form.quantity ||
    !form.rate
  ) {
    alert("Please fill all fields");
    return;
  }

  const product = products.find(
    (p) =>
      p.name.trim().toLowerCase() ===
      form.product.trim().toLowerCase()
  );

  if (!product) {
    alert("Product not found");
    return;
  }

  if (Number(form.quantity) > Number(product.stock)) {
    alert(
      `Only ${product.stock} stock available`
    );
    return;
  }

  const total =
    Number(form.quantity) *
    Number(form.rate);

  const paid = Number(form.paid || 0);

  const sale = {
    id: editId || Date.now(),
    invoice: form.invoice,
    customer: form.customer,
    product: form.product,
    quantity: Number(form.quantity),
    rate: Number(form.rate),
    total,
    paid,
    due: total - paid,
    status:
      paid >= total
        ? "Paid"
        : paid === 0
        ? "Due"
        : "Partial",
  };

  let updated;

  if (editId) {
    updated = sales.map((item) =>
      item.id === editId ? sale : item
    );
  } else {
    const result = updateStock(
      form.product,
      Number(form.quantity),
      "sale"
    );

    if (!result.success) {
      alert(result.message);
      return;
    }

    updated = [...sales, sale];
  }

  setSales(updated);

  localStorage.setItem(
    "sales",
    JSON.stringify(updated)
  );

  setForm({
    invoice:
      "SAL-" +
      String(updated.length + 1).padStart(
        4,
        "0"
      ),
    customer: "",
    product: "",
    quantity: "",
    rate: "",
    paid: "",
  });

  setEditId(null);
};