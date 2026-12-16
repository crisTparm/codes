
const latitude = -22.9068;
const longitude = -43.1729;

async function buscarPrevisao() {

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,precipitation_probability_max,precipitation_sum,wind_speed_10m_max,uv_index_max&forecast_days=7&timezone=America%2FSao_Paulo`;

    try {

        const resposta = await fetch(url);

        if (!resposta.ok) {
            throw new Error("Erro ao consultar a API");
        }

        const dados = await resposta.json();

        console.log("Dados recebidos:", dados);

        const previsao = dados.daily;

        let html = "<h2>Previsão do Rio de Janeiro</h2>";

        for (let i = 0; i < previsao.time.length; i++) {
            
            const data = new Date(previsao.time[i] + "T12:00:00");

            const diaSemana = data.toLocaleDateString("pt-BR", {
                weekday: "long"
            });

            const dataFormatada = data.toLocaleDateString("pt-BR", {
                day: "2-digit",
                month: "short"
            });

            html += `
                <div class="card-dia">
                    <h3>${diaSemana}</h3>
                    <span class="data">${dataFormatada}</span>

                    <div class="temperatura">
                        ${previsao.temperature_2m_max[i]}°
                    </div>

                    <p>🌧️ Chuva: ${previsao.precipitation_probability_max[i]}%</p>
                    <p>💧 Precipitação: ${previsao.precipitation_sum[i]} mm</p>
                    <p>💨 Vento: ${previsao.wind_speed_10m_max[i]} km/h</p>
                    <p>☀️ Índice UV: ${previsao.uv_index_max[i]}</p>
                </div>
            `;

        }

        document.getElementById("resultado").innerHTML = html;

    } catch (erro) {

        console.error("Erro:", erro);

        document.getElementById("resultado").innerHTML =
            "<p>Não foi possível carregar a previsão.</p>";
    }
}

buscarPrevisao();