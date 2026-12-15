const filter = document.getElementById("statusFilter");
const rows = document.querySelectorAll("#serviceTable tr");

// Create message for empty results
const noResultsRow = document.createElement("tr");
noResultsRow.innerHTML = `
  <td colspan="3" style="text-align:center;">
    No services match this status.
  </td>
`;
noResultsRow.style.display = "none";

const tableBody = document.getElementById("serviceTable");
tableBody.appendChild(noResultsRow);

// Filter services
filter.addEventListener("change", function () {
  const selected = this.value;
  let visibleCount = 0;

  rows.forEach(row => {
    const status = row.dataset.status;

    if (selected === "all" || status === selected) {
      row.style.display = "";
      visibleCount++;
    } else {
      row.style.display = "none";
    }
  });

  // Show message if no services match
  noResultsRow.style.display =
    visibleCount === 0 ? "" : "none";
});

// Incident form submission
document
  .getElementById("incidentForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Incident report submitted successfully!");
    this.reset();
  });
