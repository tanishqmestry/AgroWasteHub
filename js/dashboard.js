async function loadData() {
  const response = await fetch("http://localhost:5000/waste");
  const wasteData = await response.json();

  const labels = wasteData.map(item => item.type);
  const quantities = wasteData.map(item => item.quantity);

  const ctx = document.getElementById('wasteChart');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        label: 'Waste Quantity (kg)',
        data: quantities,
        backgroundColor: '#87ceeb'
      }]
    }
  });
}

loadData();