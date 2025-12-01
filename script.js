const BASE_URL = "https://services.odata.org/northwind/northwind.svc";
 
document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("loadButton");
  button.addEventListener("click", loadEntity);
});
 
async function loadEntity() {
  const dropdownValue = document.getElementById("entitySelect").value;
  const customValue = document.getElementById("customEntity").value.trim();
  const entity = customValue || dropdownValue;
 
  const errorDiv = document.getElementById("error");
  const container = document.getElementById("result");
 
  errorDiv.textContent = "";
  container.innerHTML = "";
 
  const url = `${BASE_URL}/${entity}?$format=json`;
  console.log("Calling:", url);
 
  try {
    const res = await fetch(url);
 
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} - ${res.statusText}`);
    }
 
    const data = await res.json();
 
    if (!data.value || !Array.isArray(data.value) || data.value.length === 0) {
      errorDiv.textContent = `No data found for entity set: ${entity}`;
      return;
    }
 
    renderTable(data.value);
  } catch (err) {
    console.error(err);
    errorDiv.textContent = `Error loading data for "${entity}": ${err.message}`;
  }
}
 
function renderTable(rows) {
  const container = document.getElementById("result");
  container.innerHTML = "";
 
  const table = document.createElement("table");
 
  const headerRow = document.createElement("tr");
  const keys = Object.keys(rows[0]);
 
  keys.forEach((k) => {
    if (k.startsWith("@")) return; // skip @odata stuff
    const th = document.createElement("th");
    th.textContent = k;
    headerRow.appendChild(th);
  });
  table.appendChild(headerRow);
 
  rows.forEach((row) => {
    const tr = document.createElement("tr");
    keys.forEach((k) => {
      if (k.startsWith("@")) return;
      const td = document.createElement("td");
      td.textContent = row[k];
      tr.appendChild(td);
    });
    table.appendChild(tr);
  });
 
  container.appendChild(table);
}