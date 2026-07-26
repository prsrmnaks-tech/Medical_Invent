import { useState } from 'react';

function MedicineForm({ addMedicine, closeForm }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [stock, setStock] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [price, setPrice] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    const newMedicine = {
      name: name,
      category: category,
      stock: Number(stock),
      expiryDate: expiryDate,
      price: Number(price),
    };

    addMedicine(newMedicine);
  }

  return (
    <form className="medicine-form" onSubmit={handleSubmit}>
      <h2>Add Medicine</h2>

      <label>Medicine Name</label>
      <input
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
      />

      <label>Category</label>
      <input
        type="text"
        value={category}
        onChange={(event) => setCategory(event.target.value)}
        required
      />

      <label>Stock</label>
      <input
        type="number"
        value={stock}
        onChange={(event) => setStock(event.target.value)}
        required
      />

      <label>Expiry Date</label>
      <input
        type="date"
        value={expiryDate}
        onChange={(event) => setExpiryDate(event.target.value)}
        required
      />

      <label>Price</label>
      <input
        type="number"
        value={price}
        onChange={(event) => setPrice(event.target.value)}
        required
      />

      <div className="form-buttons">
        <button type="submit">Save Medicine</button>
        <button type="button" className="cancel-button" onClick={closeForm}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default MedicineForm;
