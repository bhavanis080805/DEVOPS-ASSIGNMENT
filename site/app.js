const filter = document.getElementById("statusFilter");
const rows = document.querySelectorAll("#serviceTable tr");

filter.addEventListener("change", function () {

    const selected = this.value;

    rows.forEach(row => {

        const status = row.dataset.status;

        if (selected === "all" || status === selected) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
});

document
.getElementById("incidentForm")
.addEventListener("submit", function (e) {

    e.preventDefault();

    alert("Incident report submitted successfully!");
    this.reset();
});