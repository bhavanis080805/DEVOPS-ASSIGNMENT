const filter = document.getElementById("statusFilter");

const rows = document.querySelectorAll(
    "#serviceTable tr[data-status]"
);

const noResults = document.getElementById("noResults");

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

    if (visibleCount === 0) {

        noResults.style.display = "";

    } else {

        noResults.style.display = "none";

    }

});

document
    .getElementById("incidentForm")
    .addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Incident report submitted successfully!");

        this.reset();

    });
