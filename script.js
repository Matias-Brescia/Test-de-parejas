(function () {
  const form = document.getElementById("testForm");
  const resultBox = document.getElementById("result");
  const scoreText = document.getElementById("scoreText");
  const categoryText = document.getElementById("categoryText");
  const breakdown = document.getElementById("breakdown");
  const advice = document.getElementById("advice");
  const submitBtn = document.getElementById("submitBtn");
  const resetBtn = document.getElementById("resetBtn");

  function categorize(total) {
    if (total <= 4)
      return {
        label: "Patrones de comportamiento saludables",
        color: "green",
        level: "low",
      };
    if (total <= 7)
      return {
        label: "Algunas señales de alerta",
        color: "orange",
        level: "mild",
      };
    if (total <= 11)
      return {
        label: "Patrones potencialmente problemáticos",
        color: "darkorange",
        level: "moderate",
      };
    return {
      label: "Comportamientos de alto riesgo",
      color: "red",
      level: "high",
    };
  }

  const domains = {
    q1: "Desregulación emocional",
    q2: "Celos / conducta controladora",
    q3: "Manipulación emocional",
    q4: "Impulsividad peligrosa",
    q5: "Reacciones desproporcionadas",
  };

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();

    const data = new FormData(form);
    let total = 0;
    const responses = {};

    for (let i = 1; i <= 5; i++) {
      const key = "q" + i;
      const val = parseInt(data.get(key), 10);

      if (Number.isNaN(val)) {
        alert("Por favor responde todas las preguntas.");
        return;
      }

      responses[key] = val;
      total += val;
    }

    const cat = categorize(total);

    scoreText.textContent = `Puntuación total: ${total} / 15`;
    categoryText.textContent = cat.label;
    categoryText.style.color = cat.color;

    const flagged = [];
    for (const [k, v] of Object.entries(responses)) {
      if (v >= 2) flagged.push({domain: domains[k], value: v});
    }

    if (flagged.length === 0) {
      breakdown.innerHTML =
        "Desglose: No se detectan comportamientos en niveles de alerta significativos en las respuestas.";
    } else {
      const list = flagged
        .map(
          (f) =>
            `<li>${f.domain}: respuesta en nivel ${f.value} (señal a observar)</li>`
        )
        .join("");

      breakdown.innerHTML = `<strong>Desglose:</strong><ul style="margin:6px 0 0 18px;">${list}</ul>`;
    }

    let adviceHtml = "";
    if (cat.level === "low") {
      adviceHtml =
        "Interpretación: Tus respuestas muestran patrones generalmente saludables.";
    } else if (cat.level === "mild") {
      adviceHtml =
        "Interpretación: Hay algunas señales que conviene observar. Práctica comunicación asertiva.";
    } else if (cat.level === "moderate") {
      adviceHtml =
        "Interpretación: Existen comportamientos preocupantes. Considera apoyo profesional.";
    } else {
      adviceHtml =
        "<span class='danger'>Interpretación: Comportamientos de alto riesgo.</span> Busca ayuda inmediata.";
    }

    advice.innerHTML = adviceHtml;

    resultBox.style.display = "block";
    submitBtn.disabled = true;
  });

  resetBtn.addEventListener("click", function () {
    form.reset();
    resultBox.style.display = "none";
    submitBtn.disabled = false;
    window.scrollTo({top: 0, behavior: "smooth"});
  });
})();
