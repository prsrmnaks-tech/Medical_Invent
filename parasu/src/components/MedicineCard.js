function MedicineCard({ medicine }) {
  return (
    <div className="medicine-card">
      <span>{medicine.name}</span>
      <span>{medicine.category}</span>
      <span>{medicine.stock}</span>
      <span>{medicine.expiryDate}</span>
      <span>Rs. {medicine.price}</span>
    </div>
  );
}

export default MedicineCard;
