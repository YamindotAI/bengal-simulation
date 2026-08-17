const model =
  new BengalEconomicModel(15);


const state = {

  tax: 55,

  exports: 50,

  imports: 65,

  war: 20,

  inflation: 35,

  wages: 20

};


const sliders = {

  tax:
    document.getElementById(
      "taxSlider"
    ),

  exports:
    document.getElementById(
      "exportSlider"
    ),

  imports:
    document.getElementById(
      "importsSlider"
    ),

  war:
    document.getElementById(
      "warSlider"
    ),

  inflation:
    document.getElementById(
      "inflationSlider"
    ),

  wages:
    document.getElementById(
      "wageSlider"
    )

};


const valueDisplays = {

  tax:
    document.getElementById(
      "taxValue"
    ),

  exports:
    document.getElementById(
      "exportValue"
    ),

  imports:
    document.getElementById(
      "importsValue"
    ),

  war:
    document.getElementById(
      "warValue"
    ),

  inflation:
    document.getElementById(
      "inflationValue"
    ),

  wages:
    document.getElementById(
      "wageValue"
    )

};


/* ========================================================= */
/* CHART */
/* ========================================================= */

const chartCanvas =
  document.getElementById(
    "economyChart"
  );


const chartContext =
  chartCanvas?.getContext(
    "2d"
  );


let chartMode =
  "all";


const economyChart =
  chartContext
  && typeof Chart !== "undefined"
  ? new Chart(
    chartContext,
    {

      type: "line",

      data: {

        labels: [],

        datasets: [

          {
            label:
              "Food Access",

            data: [],

            borderColor:
              "#1f4b3b",

            backgroundColor:
              "rgba(31,75,59,.08)",

            borderWidth: 2,

            pointRadius: 0,

            tension: 0.3
          },

          {
            label:
              "Textile Industry",

            data: [],

            borderColor:
              "#9d483e",

            borderWidth: 2,

            pointRadius: 0,

            tension: 0.3
          },

          {
            label:
              "Purchasing Power",

            data: [],

            borderColor:
              "#c2a35d",

            borderWidth: 2,

            pointRadius: 0,

            borderDash:
              [6, 5],

            tension: 0.3
          }

        ]

      },


      options: {

        responsive: true,

        maintainAspectRatio: false,

        interaction: {

          mode:
            "index",

          intersect:
            false

        },


        plugins: {

          legend: {

            position:
              "bottom",

            labels: {

              usePointStyle:
                true,

              pointStyle:
                "line",

              padding:
                20,

              font: {
                family:
                  "DM Sans"
              }

            }

          },

          tooltip: {

            callbacks: {

              label:
                function(context) {

                  return (
                    context.dataset.label
                    +
                    ": "
                    +
                    context.raw
                    +
                    " index"
                  );

                }

            }

          }

        },


        scales: {

          x: {

            title: {
              display: true,
              text:
                "Simulated Year"
            },

            grid: {
              display: false
            }

          },


          y: {

            min: 0,

            suggestedMax: 130,

            title: {
              display: true,
              text:
                "Normalized Index"
            }

          }

        }

      }

    }
  )
  : null;


if (
  !economyChart
  && chartCanvas
) {

  chartCanvas.hidden = true;

  const chartFallback =
    document.createElement("p");

  chartFallback.className =
    "chart-fallback";

  chartFallback.textContent =
    "The chart could not be loaded. The simulation controls and summary scores are still available.";

  chartCanvas.insertAdjacentElement(
    "afterend",
    chartFallback
  );

}


/* ========================================================= */
/* UTILS */
/* ========================================================= */

function clamp(
  value,
  min = 0,
  max = 100
) {

  return Math.max(
    min,
    Math.min(
      max,
      value
    )
  );

}


function getStatus(
  score,
  type
) {

  if (
    score >= 80
  ) {

    return (
      type === "industry"
      ? "Strong"
      : "Healthy"
    );

  }


  if (
    score >= 60
  ) {

    return (
      type === "industry"
      ? "Stable"
      : "Moderate"
    );

  }


  if (
    score >= 40
  ) {

    return (
      type === "industry"
      ? "Under pressure"
      : "Vulnerable"
    );

  }


  return (
    type === "industry"
    ? "Severe decline"
    : "Critical"
  );

}


/* ========================================================= */
/* RUN SIMULATION */
/* ========================================================= */

function runSimulation() {

  const results =
    model.simulate(
      state
    );


  const summary =
    model.summarize(
      results
    );


  updateScores(
    summary
  );


  updateChart(
    results
  );


  updateExplanation(
    summary
  );


  updateCounterfactual();

}


/* ========================================================= */
/* SCORES */
/* ========================================================= */

function updateScores(
  summary
) {

  setScore(
    "food",
    summary.food,
    "food"
  );


  setScore(
    "industry",
    summary.industry,
    "industry"
  );


  setScore(
    "purchasing",
    summary.purchasing,
    "food"
  );


  setScore(
    "resilience",
    summary.resilience,
    "food"
  );

}


function setScore(
  id,
  value,
  type
) {

  const score =
    document.getElementById(
      `${id}Score`
    );


  const bar =
    document.getElementById(
      `${id}Bar`
    );


  const status =
    document.getElementById(
      `${id}Status`
    );


  score.textContent =
    value;


  bar.style.width =
    `${clamp(value)}%`;


  status.textContent =
    getStatus(
      value,
      type
    );

}


/* ========================================================= */
/* CHART */
/* ========================================================= */

function updateChart(
  results
) {

  if (!economyChart) {
    return;
  }

  const foodAccess =
    results.domesticFood.map(
      (
        food,
        index
      ) => {

        return Math.round(
          (
            food * 0.45
          )
          +
          (
            results
              .purchasingPower[index]
            * 0.55
          )
        );

      }
    );


  economyChart.data.labels =
    results.year;


  economyChart
    .data
    .datasets[0]
    .data =
      foodAccess;


  economyChart
    .data
    .datasets[1]
    .data =
      results
        .industry
        .map(Math.round);


  economyChart
    .data
    .datasets[2]
    .data =
      results
        .purchasingPower
        .map(Math.round);


  economyChart
    .data
    .datasets[0]
    .hidden =
      chartMode === "industry";


  economyChart
    .data
    .datasets[1]
    .hidden =
      chartMode === "food";


  economyChart
    .data
    .datasets[2]
    .hidden =
      chartMode === "industry";


  economyChart.update();

}


/* ========================================================= */
/* EXPLANATION ENGINE */
/* ========================================================= */

function updateExplanation(
  summary
) {

  const explanations = [];


  if (
    state.inflation > 60
  ) {

    explanations.push(
      "High food-price inflation causes the food-price index to rise much faster, reducing purchasing power."
    );

  }


  if (
    state.wages < 30
  ) {

    explanations.push(
      "Weak wage growth means worker income struggles to keep pace with rising prices."
    );

  }


  if (
    state.exports > 60
  ) {

    explanations.push(
      "High export pressure reduces the share of modeled production remaining in the domestic food economy."
    );

  }


  if (
    state.imports > 60
  ) {

    explanations.push(
      "Strong imported-textile competition accelerates the decline of the modeled local textile sector."
    );

  }


  if (
    state.tax > 55
  ) {

    explanations.push(
      "High revenue pressure reduces agricultural reinvestment and adds additional stress to local industry."
    );

  }


  if (
    state.war > 60
  ) {

    explanations.push(
      "Severe wartime pressure simultaneously affects food distribution, prices, production, and industry."
    );

  }


  if (
    explanations.length === 0
  ) {

    explanations.push(
      "This scenario contains relatively moderate policy pressure, allowing food access and local economic resilience to remain comparatively stable."
    );

  }


  if (
    summary.purchasing
    <
    summary.food
  ) {

    explanations.push(
      "Notice that food access is constrained by purchasing power: having food in the modeled economy does not guarantee that households can afford it."
    );

  }


  const container =
    document.getElementById(
      "explanationList"
    );


  container.innerHTML =
    "";


  explanations
    .slice(0, 4)
    .forEach(
      (
        text,
        index
      ) => {

        const item =
          document.createElement(
            "div"
          );


        item.className =
          "explanation-item";


        item.innerHTML =
          `
            <span>${index + 1}</span>
            <p>${text}</p>
          `;


        container.appendChild(
          item
        );

      }
    );

}


/* ========================================================= */
/* COUNTERFACTUAL LAB */
/* ========================================================= */

let activeExperiment =
  "exports";


const experiments = {

  exports: {

    title:
      "What if export pressure were lower?",

    modify:
      inputs => ({
        ...inputs,

        exports:
          inputs.exports * 0.6
      }),

    message:
      "Reducing export pressure leaves a larger share of modeled production available to the domestic economy."

  },


  tax: {

    title:
      "What if revenue pressure were lower?",

    modify:
      inputs => ({
        ...inputs,

        tax:
          inputs.tax * 0.6
      }),

    message:
      "Lower revenue pressure improves the model's agricultural and industrial growth rates."

  },


  inflation: {

    title:
      "What if food inflation were lower?",

    modify:
      inputs => ({
        ...inputs,

        inflation:
          inputs.inflation * 0.5
      }),

    message:
      "Lower inflation allows worker wages to retain more purchasing power."

  },


  wages: {

    title:
      "What if wages rose faster?",

    modify:
      inputs => ({
        ...inputs,

        wages:
          Math.min(
            100,
            inputs.wages + 45
          )
      }),

    message:
      "Faster wage growth improves the modeled ability of households to purchase food even when food prices remain elevated."

  }

};


function updateCounterfactual() {

  const currentResults =
    model.simulate(
      state
    );


  const currentSummary =
    model.summarize(
      currentResults
    );


  const experiment =
    experiments[
      activeExperiment
    ];


  const alternativeInputs =
    experiment.modify(
      state
    );


  const alternativeResults =
    model.simulate(
      alternativeInputs
    );


  const alternativeSummary =
    model.summarize(
      alternativeResults
    );


  document
    .getElementById(
      "experimentTitle"
    )
    .textContent =
      experiment.title;


  document
    .getElementById(
      "currentFood"
    )
    .textContent =
      currentSummary.food;


  document
    .getElementById(
      "alternativeFood"
    )
    .textContent =
      alternativeSummary.food;


  document
    .getElementById(
      "comparisonMessage"
    )
    .textContent =
      experiment.message;

}


/* ========================================================= */
/* SLIDERS */
/* ========================================================= */

Object.keys(
  sliders
)
.forEach(
  key => {

    sliders[key]
      .addEventListener(
        "input",
        event => {

          state[key] =
            Number(
              event.target.value
            );


          valueDisplays[key]
            .textContent =
              state[key];


          document
            .querySelectorAll(
              ".preset-card"
            )
            .forEach(
              button => {

                button
                  .classList
                  .remove(
                    "active"
                  );

              }
            );


          const custom =
            document.querySelector(
              '[data-preset="custom"]'
            );


          custom
            ?.classList
            .add(
              "active"
            );


          runSimulation();

        }
      );

  }
);


/* ========================================================= */
/* PRESETS */
/* ========================================================= */

document
  .querySelectorAll(
    ".preset-card"
  )
  .forEach(
    button => {

      button.addEventListener(
        "click",
        () => {

          const presetName =
            button.dataset.preset;


          const preset =
            historicalData
              .presets[presetName];


          Object.assign(
            state,
            preset
          );


          syncControls();


          document
            .querySelectorAll(
              ".preset-card"
            )
            .forEach(
              card =>
                card
                  .classList
                  .remove(
                    "active"
                  )
            );


          button
            .classList
            .add(
              "active"
            );


          runSimulation();

        }
      );

    }
  );


function syncControls() {

  Object.keys(
    sliders
  )
  .forEach(
    key => {

      sliders[key].value =
        state[key];


      valueDisplays[key]
        .textContent =
          Math.round(
            state[key]
          );

    }
  );

}


/* ========================================================= */
/* RESET */
/* ========================================================= */

document
  .getElementById(
    "resetButton"
  )
  .addEventListener(
    "click",
    () => {

      Object.assign(
        state,
        historicalData
          .presets
          .colonial
      );


      syncControls();


      document
        .querySelectorAll(
          ".preset-card"
        )
        .forEach(
          card =>
            card
              .classList
              .remove(
                "active"
              )
        );


      document
        .querySelector(
          '[data-preset="colonial"]'
        )
        ?.classList
        .add(
          "active"
        );


      runSimulation();

    }
  );


/* ========================================================= */
/* CHART MODES */
/* ========================================================= */

document
  .querySelectorAll(
    ".chart-mode"
  )
  .forEach(
    button => {

      button.addEventListener(
        "click",
        () => {

          chartMode =
            button
              .dataset
              .chartMode;


          document
            .querySelectorAll(
              ".chart-mode"
            )
            .forEach(
              item =>
                item
                  .classList
                  .remove(
                    "active"
                  )
            );


          button
            .classList
            .add(
              "active"
            );


          runSimulation();

        }
      );

    }
  );


/* ========================================================= */
/* EXPERIMENT BUTTONS */
/* ========================================================= */

document
  .querySelectorAll(
    ".experiment-button"
  )
  .forEach(
    button => {

      button.addEventListener(
        "click",
        () => {

          activeExperiment =
            button
              .dataset
              .experiment;


          document
            .querySelectorAll(
              ".experiment-button"
            )
            .forEach(
              item =>
                item
                  .classList
                  .remove(
                    "active"
                  )
            );


          button
            .classList
            .add(
              "active"
            );


          updateCounterfactual();

        }
      );

    }
  );


/* ========================================================= */
/* TIMELINE */
/* ========================================================= */

const modernScenario = {
  harmAvoided: 50,
  reinvestment: 50,
  socialInvestment: 50,
  years: 50
};


const modernControls = {
  harmAvoided: document.getElementById("harmAvoidedSlider"),
  reinvestment: document.getElementById("reinvestmentSlider"),
  socialInvestment: document.getElementById("socialInvestmentSlider"),
  years: document.getElementById("projectionYearsSlider")
};


const modernData =
  historicalData.modernBangladesh;


function formatModernMetric(
  metric,
  value
) {

  if (metric.unit === "currency") {
    return `$${Math.round(value).toLocaleString("en-US")}`;
  }

  return `${value.toFixed(metric.decimals)}%`;

}


function renderModernData() {

  const grid =
    document.getElementById("modernStatGrid");

  grid.innerHTML = modernData.metrics.map(metric => `
    <article class="modern-stat-card">
      <div class="modern-stat-title">
        <span>${metric.label}</span>
        <small>${metric.direction}</small>
      </div>
      <div class="modern-stat-comparison">
        <div>
          <small>Observed · ${metric.year}</small>
          <strong>${formatModernMetric(metric, metric.value)}</strong>
        </div>
        <span aria-hidden="true">→</span>
        <div>
          <small>Modeled scenario</small>
          <strong id="modern-${metric.key}-modeled"></strong>
        </div>
      </div>
      <p id="modern-${metric.key}-range"></p>
      <a class="metric-source" href="${metric.url}" target="_blank" rel="noopener noreferrer">
        ${metric.source}
      </a>
    </article>
  `).join("");

  document.getElementById("modernDataSources").innerHTML = `
    <strong>Data provenance</strong>
    <span>Observed values are stored once in data.js.</span>
    <span>Sources accessed ${modernData.accessed}.</span>
  `;

}


function updateModernScenario() {

  const avoided = modernScenario.harmAvoided / 100;
  const reinvestment = modernScenario.reinvestment / 100;
  const social = modernScenario.socialInvestment / 100;
  const time = modernScenario.years / 75;

  /*
    Observed baselines come from BBS and World Bank data.
    The scenario factor is an explicit educational assumption;
    it is not a causal estimate of colonialism's measured effect.
  */
  const observed = Object.fromEntries(
    modernData.metrics.map(metric => [metric.key, metric.value])
  );

  const weights = modernData.model.weights;
  const effects = modernData.model.effects;

  const scenarioFactor = time * (
    avoided * weights.harmAvoided
    + reinvestment * weights.reinvestment
    + social * weights.socialInvestment
  );

  const unemployment = Math.max(
    1.5,
    observed.unemployment * (1 + scenarioFactor * effects.unemployment)
  );

  const poverty = Math.max(
    2,
    observed.poverty * (1 + scenarioFactor * effects.poverty)
  );

  const gdpPpp = observed.gdpPpp * (1 + scenarioFactor * effects.gdpPpp);
  const manufacturing = observed.manufacturing
    + scenarioFactor * effects.manufacturingPoints;

  const setRange = (id, low, high, formatter) => {
    document.getElementById(id).textContent =
      `Illustrative sensitivity band: ${formatter(low)}–${formatter(high)}`;
  };

  const bands = modernData.model.sensitivityBands;

  const modeledValues = {
    unemployment,
    poverty,
    gdpPpp,
    manufacturing
  };

  modernData.metrics.forEach(metric => {
    document.getElementById(`modern-${metric.key}-modeled`).textContent =
      formatModernMetric(metric, modeledValues[metric.key]);
  });

  setRange(
    "modern-unemployment-range",
    Math.max(1, unemployment * bands.unemployment[0]),
    unemployment * bands.unemployment[1],
    value => `${value.toFixed(1)}%`
  );
  setRange(
    "modern-poverty-range",
    Math.max(1, poverty * bands.poverty[0]),
    poverty * bands.poverty[1],
    value => `${value.toFixed(1)}%`
  );
  setRange(
    "modern-gdpPpp-range",
    gdpPpp * bands.gdpPpp[0],
    gdpPpp * bands.gdpPpp[1],
    value => `$${Math.round(value).toLocaleString("en-US")}`
  );
  setRange(
    "modern-manufacturing-range",
    manufacturing * bands.manufacturing[0],
    manufacturing * bands.manufacturing[1],
    value => `${value.toFixed(1)}%`
  );

  document.getElementById("harmAvoidedValue").textContent =
    `${modernScenario.harmAvoided}%`;
  document.getElementById("reinvestmentValue").textContent =
    `${modernScenario.reinvestment}%`;
  document.getElementById("socialInvestmentValue").textContent =
    `${modernScenario.socialInvestment}%`;
  document.getElementById("projectionYearsValue").textContent =
    `${modernScenario.years} years`;

  document.getElementById("modernNarrative").textContent =
    `With these assumptions, the model changes unemployment from `
    + `${observed.unemployment}% to ${unemployment.toFixed(1)}%, poverty from `
    + `${observed.poverty}% to ${poverty.toFixed(1)}%, and GDP per person from `
    + `$${Math.round(observed.gdpPpp).toLocaleString("en-US")} to `
    + `$${Math.round(gdpPpp).toLocaleString("en-US")}. `
    + `The observed column is real data; the modeled column is a transparent `
    + `alternate-history calculation, not a measured historical fact.`;

}


Object.entries(modernControls).forEach(([key, control]) => {
  control.addEventListener("input", event => {
    modernScenario[key] = Number(event.target.value);
    updateModernScenario();
  });
});


document.getElementById("modernResetButton").addEventListener("click", () => {
  Object.assign(modernScenario, {
    harmAvoided: 50,
    reinvestment: 50,
    socialInvestment: 50,
    years: 50
  });

  Object.entries(modernControls).forEach(([key, control]) => {
    control.value = modernScenario[key];
  });

  updateModernScenario();
});


/* ========================================================= */
/* TIMELINE */
/* ========================================================= */

function renderTimeline() {

  const container =
    document.getElementById(
      "timelineContainer"
    );


  historicalData
    .timeline
    .forEach(
      item => {

        const card =
          document.createElement(
            "article"
          );


        card.className =
          "timeline-card";


        card.innerHTML =
          `
            <span class="timeline-dot"></span>

            <span class="timeline-year">
              ${item.year}
            </span>

            <h3>
              ${item.title}
            </h3>

            <p>
              ${item.description}
            </p>
          `;


        container.appendChild(
          card
        );

      }
    );

}


/* ========================================================= */
/* KNOWLEDGE */
/* ========================================================= */

function renderKnowledge() {

  const container =
    document.getElementById(
      "knowledgeGrid"
    );


  historicalData
    .knowledge
    .forEach(
      item => {

        const card =
          document.createElement(
            "article"
          );


        card.className =
          "knowledge-card";


        card.innerHTML =
          `
            <span class="knowledge-icon">
              ${item.icon}
            </span>

            <h3>
              ${item.title}
            </h3>

            <p>
              ${item.description}
            </p>
          `;


        container.appendChild(
          card
        );

      }
    );

}


/* ========================================================= */
/* SOURCES */
/* ========================================================= */

function renderSources() {

  const container =
    document.getElementById(
      "sourcesGrid"
    );


  historicalData
    .sources
    .forEach(
      item => {

        const card =
          document.createElement(
            "a"
          );


        card.className =
          "source-card";


        card.href =
          item.url;


        card.target =
          "_blank";


        card.rel =
          "noopener noreferrer";


        card.innerHTML =
          `
            <span>
              ${item.type}
            </span>

            <strong>
              ${item.title}
            </strong>

            <small>
              ${item.author}
            </small>
          `;


        container.appendChild(
          card
        );

      }
    );

}


/* ========================================================= */
/* INITIALIZATION */
/* ========================================================= */

renderTimeline();

renderKnowledge();

renderSources();

syncControls();

renderModernData();

updateModernScenario();

runSimulation();
