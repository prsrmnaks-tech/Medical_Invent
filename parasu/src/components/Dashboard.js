  import { useEffect, useState } from 'react';
import SearchBar from './SearchBar';
import FilterBar from './FilterBar';
import MedicineTable from './MedicineTable';
import MedicineForm from './MedicineForm';
import Loading from './Loading';
import EmptyState from './EmptyState';
import ErrorState from './ErrorState';

function Dashboard() {
  const [medicines, setMedicines] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [priority, setPriority] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMedicines();
  }, []);

  function fetchMedicines() {
    fetch('http://localhost:8087/api/medicines')
      .then((response) => response.json())
      .then((data) => {
        setMedicines(data);
        setIsLoading(false);
      })
      .catch(() => {
        setError('Could not load medicines from backend.');
        setIsLoading(false);
      });
  }

  function addMedicine(newMedicine) {
    setError('');

    fetch('http://localhost:8087/api/medicines', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newMedicine),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Save failed');
        }

        return response.json();
      })
      .then((savedMedicine) => {
        setMedicines((currentMedicines) => [...currentMedicines, savedMedicine]);
        setShowForm(false);
      })
      .catch(() => {
        setError('Could not save medicine to backend.');
      });
  }

  function isExpiringSoon(expiryDate) {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const difference = expiry - today;
    const daysLeft = difference / (1000 * 60 * 60 * 24);

    return daysLeft <= 30;
  }

  const filteredMedicines = medicines.filter((medicine) => {
    const matchesSearch = medicine.name
      .toLowerCase()
      .includes(searchText.toLowerCase());

    if (priority === 'low-stock') {
      return matchesSearch && medicine.stock <= 10;
    }

    if (priority === 'expiring-soon') {
      return matchesSearch && isExpiringSoon(medicine.expiryDate);
    }

    return matchesSearch;
  });

  return (
    <main className="dashboard">
      <div className="dashboard-header">
        <div>
          <p className="small-title">Medicine Store</p>
          <h1>Dashboard</h1>
        </div>

        <button className="add-button" onClick={() => setShowForm(true)}>
          + Add Medicine
        </button>
      </div>

      <div className="dashboard-controls">
        <SearchBar searchText={searchText} setSearchText={setSearchText} />
        <FilterBar priority={priority} setPriority={setPriority} />
      </div>

      {showForm && (
        <MedicineForm
          addMedicine={addMedicine}
          closeForm={() => setShowForm(false)}
        />
      )}

      {isLoading && <Loading />}
      {error && <ErrorState message={error} />}

      {!isLoading && !error && filteredMedicines.length === 0 && <EmptyState />}

      {!isLoading && !error && filteredMedicines.length > 0 && (
        <MedicineTable medicines={filteredMedicines} />
      )}
    </main>
  );
}

export default Dashboard;
