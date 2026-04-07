// app.js corrigido — mas o histórico ainda guarda o segredo
const API_KEY = process.env.API_KEY;

async function fetchData() {
  const response = await fetch("https://api.example.com/data", {
    headers: { Authorization: `Bearer ${API_KEY}` }
  });
  return response.json();
}

module.exports = { fetchData };
