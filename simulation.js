class BengalEconomicModel {

  constructor(years = 15) {
    this.years = years;
  }


  clamp(value, min = 0, max = 200) {
    return Math.max(min, Math.min(max, value));
  }


  normalize(value) {
    return value / 100;
  }


  simulate(inputs) {

    const tax =
      this.normalize(inputs.tax);

    const exports =
      this.normalize(inputs.exports);

    const imports =
      this.normalize(inputs.imports);

    const war =
      this.normalize(inputs.war);

    const inflationPressure =
      this.normalize(inputs.inflation);

    const wageGrowth =
      this.normalize(inputs.wages);


    /*
      All indices begin at 100.

      These are normalized educational indices,
      NOT historical measurements.
    */

    let foodSupply = 100;

    let domesticFood = 100;

    let foodPrice = 100;

    let wage = 100;

    let textileIndustry = 100;

    let employment = 100;

    let purchasingPower = 100;

    let resilience = 100;


    const results = {

      year: [],

      foodSupply: [],

      domesticFood: [],

      foodPrice: [],

      wage: [],

      purchasingPower: [],

      industry: [],

      employment: [],

      resilience: []

    };


    for (
      let year = 0;
      year <= this.years;
      year++
    ) {

      results.year.push(year);

      results.foodSupply.push(
        this.clamp(foodSupply)
      );

      results.domesticFood.push(
        this.clamp(domesticFood)
      );

      results.foodPrice.push(
        this.clamp(foodPrice, 0, 500)
      );

      results.wage.push(
        this.clamp(wage, 0, 500)
      );

      results.purchasingPower.push(
        this.clamp(purchasingPower)
      );

      results.industry.push(
        this.clamp(textileIndustry)
      );

      results.employment.push(
        this.clamp(employment)
      );

      results.resilience.push(
        this.clamp(resilience)
      );


      /*
        -----------------------------------------------
        1. FOOD PRODUCTION
        -----------------------------------------------

        Severe taxation can reduce the ability of
        agricultural producers to reinvest.

        War creates disruption.

        These coefficients are illustrative.
      */

      const agriculturalPressure =
        (tax * 0.012)
        +
        (war * 0.014);


      const agriculturalGrowth =
        0.015
        -
        agriculturalPressure;


      foodSupply *=
        (1 + agriculturalGrowth);



      /*
        -----------------------------------------------
        2. DOMESTIC FOOD AVAILABILITY
        -----------------------------------------------

        The model assumes that stronger export pressure
        and wartime diversion reduce the share of the
        food-production index available domestically.
      */

      const exportLoss =
        exports * 0.018;

      const warDiversion =
        war * 0.018;


      domesticFood =
        foodSupply
        *
        (1 - exportLoss - warDiversion);


      domesticFood =
        Math.max(
          domesticFood,
          foodSupply * 0.35
        );



      /*
        -----------------------------------------------
        3. FOOD PRICES
        -----------------------------------------------

        Prices respond to:

        - baseline inflation
        - reduced domestic availability
        - wartime pressure
      */

      const scarcityRatio =
        Math.max(
          0,
          1 - domesticFood / 100
        );


      const yearlyInflation =
        0.01
        +
        (inflationPressure * 0.075)
        +
        (scarcityRatio * 0.06)
        +
        (war * 0.035);


      foodPrice *=
        (1 + yearlyInflation);



      /*
        -----------------------------------------------
        4. TEXTILE INDUSTRY
        -----------------------------------------------

        Local industry faces:

        - imported manufactured competition
        - taxation
        - wartime disruption

        but still has a small baseline adaptation rate.
      */

      const industryPressure =
        (imports * 0.06)
        +
        (tax * 0.018)
        +
        (war * 0.018);


      const industryGrowth =
        0.025
        -
        industryPressure;


      textileIndustry *=
        (1 + industryGrowth);


      textileIndustry =
        Math.max(
          textileIndustry,
          5
        );



      /*
        -----------------------------------------------
        5. EMPLOYMENT
        -----------------------------------------------

        Industrial strength influences employment.

        This is intentionally simplified.
      */

      employment =
        (
          textileIndustry * 0.60
        )
        +
        (
          domesticFood * 0.25
        )
        +
        15;



      /*
        -----------------------------------------------
        6. WAGES
        -----------------------------------------------

        Wage growth comes from user input.

        Weak employment reduces the effective benefit.
      */

      const employmentFactor =
        employment / 100;


      const wageRate =
        0.004
        +
        (
          wageGrowth
          *
          0.045
          *
          employmentFactor
        );


      wage *=
        (1 + wageRate);



      /*
        -----------------------------------------------
        7. PURCHASING POWER
        -----------------------------------------------

        Core concept:

                     Wage Index
        ---------------------------------
                    Food Price Index

        normalized to baseline 100.
      */

      purchasingPower =
        (wage / foodPrice)
        *
        100;



      /*
        -----------------------------------------------
        8. RESILIENCE
        -----------------------------------------------

        Resilience combines:

        - food access
        - purchasing power
        - industry
        - employment
      */


      const foodAccess =
        (
          domesticFood * 0.45
        )
        +
        (
          purchasingPower * 0.55
        );


      resilience =
        (
          foodAccess * 0.35
        )
        +
        (
          purchasingPower * 0.25
        )
        +
        (
          textileIndustry * 0.20
        )
        +
        (
          employment * 0.20
        );

    }


    return results;

  }


  summarize(results) {

    const last =
      results.year.length - 1;


    const foodAccess =
      (
        results.domesticFood[last] * 0.45
      )
      +
      (
        results.purchasingPower[last] * 0.55
      );


    return {

      food:
        Math.round(
          this.clamp(foodAccess, 0, 100)
        ),

      industry:
        Math.round(
          this.clamp(
            results.industry[last],
            0,
            100
          )
        ),

      purchasing:
        Math.round(
          this.clamp(
            results.purchasingPower[last],
            0,
            100
          )
        ),

      resilience:
        Math.round(
          this.clamp(
            results.resilience[last],
            0,
            100
          )
        )

    };

  }

}