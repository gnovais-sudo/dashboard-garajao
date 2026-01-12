const SHEET_ID = "1zsJjissWSm7sfuX9SYZnGpwJ5W7oZBbO";
const EVENTOS_URL = `const EVENTOS_URL =
"https://docs.google.com/spreadsheets/d/e/2PACX-1vRqF_wW18iLhJp8y01gHeD1N7ErSWJtmHkC5YGRqEgWmseKMxgF2LZZzRmhr5IyZg/pub?output=csv&gid=445663052";
`;

async function loadEventos(){
  try{
    const res = await fetch(EVENTOS_URL);
    const text = await res.text();
    const lines = text.split("\n").slice(1);

    const eventos = lines.map(l=>{
      const c = l.split(",");
      return {
        mes: c[2],
        ticket: parseFloat(c[9]) || 0,
        custo: parseFloat(c[10]) || 0
      };
    });

    document.getElementById("totalEventos").innerHTML =
      `Eventos<br><strong>${eventos.length}</strong>`;

    document.getElementById("ticketMedio").innerHTML =
      `Ticket Médio<br><strong>R$ ${(avg(eventos.map(e=>e.ticket))).toFixed(2)}</strong>`;

    document.getElementById("custoMedio").innerHTML =
      `Custo Médio<br><strong>R$ ${(avg(eventos.map(e=>e.custo))).toFixed(2)}</strong>`;

    renderTicketPorMes(eventos);
  }catch(e){
    document.body.innerHTML = "<h2>Erro ao carregar dados. Verifique se a aba EVENTOS está publicada como CSV.</h2>";
  }
}

function renderTicketPorMes(eventos){
  const grouped = {};
  eventos.forEach(e=>{
    grouped[e.mes] = grouped[e.mes] || [];
    grouped[e.mes].push(e.ticket);
  });

  new Chart(document.getElementById("ticketPorMes"), {
    type: "bar",
    data: {
      labels: Object.keys(grouped),
      datasets: [{
        label: "Ticket Médio por Mês",
        data: Object.values(grouped).map(v=>avg(v))
      }]
    }
  });
}

function avg(arr){
  return arr.reduce((a,b)=>a+b,0)/(arr.length||1);
}

loadEventos();
