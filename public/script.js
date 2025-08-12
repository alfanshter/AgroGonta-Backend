const API_URL = '';

let scheduleList = [];

function setMode(mode) {
  fetch(API_URL + '/mode', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ mode })
  }).then(res => res.json()).then(console.log);
}

function addSchedule() {
  const jam = document.getElementById('jam').value;
  const durasi = parseInt(document.getElementById('durasi').value);
  if (!jam || !durasi) return alert("Lengkapi jam dan durasi");

  scheduleList.push({ jam, durasi });
  renderSchedule();
}

function renderSchedule() {
  const list = document.getElementById('jadwal-list');
  list.innerHTML = '';
  scheduleList.forEach((s, i) => {
    list.innerHTML += `<li>${s.jam} - ${s.durasi}s <button onclick="deleteSchedule(${i})">❌</button></li>`;
  });
}

function deleteSchedule(i) {
  scheduleList.splice(i, 1);
  renderSchedule();
}

function sendSchedule() {
  fetch(API_URL + '/jadwal', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ mode: 'auto', schedule: scheduleList })
  }).then(res => res.json()).then(console.log);
}

function loadStatus() {
  fetch(API_URL + '/status')
    .then(res => res.json())
    .then(data => {
      const tbody = document.querySelector('#status-table tbody');
      tbody.innerHTML = '';
      data.forEach(row => {
        tbody.innerHTML += `<tr>
          <td>${row.created_at}</td>
          <td>${row.topic}</td>
          <td>${row.message}</td>
        </tr>`;
      });
    });
}

setInterval(loadStatus, 5000);
