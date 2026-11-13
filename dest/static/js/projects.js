(function () {
    "use strict";

    document.addEventListener("DOMContentLoaded", function () {
        var dataScript = document.getElementById("projects-data");
        var table = document.getElementById("project-table");

        if (!dataScript || !table) return;

        var records;
        try {
            records = JSON.parse(dataScript.textContent)
        } catch(err) {
            console.error("projects-data is not valid JSON:", err);
            return;
        }

        records.forEach(function (project, index) {
            var record = document.createElement("tr");

            var name = document.createElement("td");
            name.textContent = project.name;
            var date = document.createElement("td");
            date.textContent = project.date;
            var desc = document.createElement("td");
            desc.textContent = project.desc;
            var src = document.createElement("td");
            var srclink = document.createElement("a");
            srclink.href = project.srclink
            srclink.textContent = project.srclink
            src.appendChild(srclink);
            var demolink = document.createElement("td");
            demolink.textContent = project.demolink;

            record.appendChild(name);
            record.appendChild(date);
            record.appendChild(desc);
            record.appendChild(src);
            record.appendChild(demolink);
            table.appendChild(record);
        });
    });
})();