let url = "https://github.io";
let items = [["Notebook",80,"book.jpg"],["Pens",50,"pens.jpg"],["Pencils",30,"pencil.jpg"],["Erasers",20,"eraser.jpg"],["Highlighters",60,"highlight.jpg"],["Geometry Box",120,"geometry.jpg"],["Ruler",25,"rular.jpg"]];
let total = 0, count = 0;

function go(id) {
  document.querySelectorAll(".page").forEach(p => p.hidden = true);
  document.getElementById(id).hidden = false;
}

function start() {
  hi.innerText = "Welcome, " + (u.value || "Student");
  nav.hidden = false; go("home"); show();
}

function show() {
  grid.innerHTML = items.filter(p => p[0].toLowerCase().includes(q.value.toLowerCase())).map((p, i) => 
    `<div class="card"><img src="${url+p[2]}"><h3>${p[0]}</h3><p>₹${p[1]}</p><button class="btn" onclick="add(${i})">Add</button></div>`
  ).join("");
}

function add(i) {
  c.innerText = ++count;
  t.innerText = total += items[i][1];
  list.innerHTML += `<p>• ${items[i][0]} — ₹${items[i][1]}</p>`;
}
