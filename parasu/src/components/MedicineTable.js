import MedicineCard from './MedicineCard';

function MedicineTable({ medicines }) {
  return (
    <section className="medicine-table">
      <div className="table-heading">
        <span>Name</span>
        <span>Category</span>
        <span>Stock</span>
        <span>Expiry Date</span>
        <span>Price</span>
      </div>

      {medicines.map((medicine) => (
        <MedicineCard key={medicine.id} medicine={medicine} />
      ))}
    </section>
  );
}

export default MedicineTable;
