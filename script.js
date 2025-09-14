const stations = [
  "Nagpur", "Wardha", "Ballarshah", "Badnera",
  "Akola", "Bhusawal", "Manmad", "Nashik Road",
  "Igatpuri", "Kalyan", "CSMT Mumbai"
];

const trains = [];
const scheduleBody = document.querySelector("#schedule tbody");
const stationSelect = document.querySelector("#stationSelect");
const trainForm = document.getElementById("trainForm");

// populate station dropdown
stations.forEach(st => {
  const opt = document.createElement("option");
  opt.value = st;
  opt.textContent = st;
  stationSelect.appendChild(opt);
});

// show form
document.getElementById("addTrain").onclick = () => {
  trainForm.style.display = "block";
};

// save train
document.getElementById("saveTrain").onclick = () => {
  const name = document.getElementById("trainName").value;
  const station = document.getElementById("stationSelect").value;
  const arr = document.getElementById("arrivalTime").value;
  const dep = document.getElementById("departureTime").value;
  if(name && station && arr && dep){
    trains.push({name, station, arrival: arr, departure: dep});
    alert("Train added!");
    trainForm.style.display = "none";
  }
};

// load sample
document.getElementById("loadSample").onclick = () => {
  trains.push(
    {name:"Vidarbha Express", station:"Nagpur", arrival:"08:00", departure:"08:30"},
    {name:"Mumbai Express", station:"Wardha", arrival:"09:00", departure:"09:20"},
    {name:"Bhusawal Fast", station:"Bhusawal", arrival:"10:00", departure:"10:25"}
  );
  alert("Sample trains loaded");
};

// run AI (simple assignment of platform = train index % 3 + 1)
document.getElementById("runAI").onclick = () => {
  scheduleBody.innerHTML = "";
  trains.forEach((t, idx) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${t.name}</td>
      <td>${t.station}</td>
      <td>${(idx % 3)+1}</td>
      <td>${t.arrival}</td>
      <td>${t.departure}</td>`;
    scheduleBody.appendChild(row);
  });
  drawTimeline();
};

// CSV export
document.getElementById("exportCSV").onclick = () => {
  let csv = "Train,Station,Platform,Arrival,Departure\n";
  trains.forEach((t, idx) => {
    csv += `${t.name},${t.station},${(idx%3)+1},${t.arrival},${t.departure}\n`;
  });
  const blob = new Blob([csv], {type:"text/csv"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "schedule.csv";
  a.click();
};

// Print plan
document.getElementById("printPlan").onclick = () => {
  window.print();
};

// Timeline visualization
function drawTimeline(){
  const canvas = document.getElementById("timelineCanvas");
  canvas.innerHTML = "";
  trains.forEach((t, idx) => {
    const block = document.createElement("div");
    block.className = "train-block";
    block.style.position = "absolute";
    block.style.left = `${idx*80}px`;
    block.style.top = `${(idx%3)*60}px`;
    block.style.width = "70px";
    block.style.height = "40px";
    block.style.background = "#4facfe";
    block.style.color = "white";
    block.style.textAlign = "center";
    block.style.lineHeight = "40px";
    block.style.borderRadius = "6px";
    block.textContent = t.name;
    canvas.appendChild(block);
  });
}

// Search
document.getElementById("searchBox").oninput = (e) => {
  const term = e.target.value.toLowerCase();
  Array.from(scheduleBody.rows).forEach(r => {
    r.style.display = r.innerText.toLowerCase().includes(term) ? "" : "none";
  });
};

// Theme toggle
document.getElementById("themeToggle").onchange = (e) => {
  document.body.classList.toggle("dark", e.target.checked);
};
