// ATENÇÃO: arquivo criado intencionalmente para o lab
const API_KEY = "sk-12345-SUPER-SECRETA-99";

async function fetchData() {
  const response = await fetch("https://api.example.com/data", {
    headers: { Authorization: `Bearer ${API_KEY}` }
  });
  return response.json();
}

module.exports = { fetchData };
