import {test,expect} from '@playwright/test';
const names=["temperature","thermal-equilibrium","zeroth-law","heat","specific-heat-capacity","molar-heat-capacity","calorimetry","latent-heat","change-of-state","thermal-expansion","linear-expansion","area-expansion","volume-expansion","anomalous-expansion-of-water","conduction","convection","radiation","newtons-law-of-cooling","heat-transfer"];
test.describe.configure({mode:'parallel'});
test.use({trace:'retain-on-failure',screenshot:'only-on-failure'});
test.beforeEach(async({page})=>{await page.route('**/central-auth.js*',r=>r.fulfill({contentType:'application/javascript',body:'window.SkillUpAuth={requireAuth:async()=>true};'}));});
const widths=[320,360,390,768,1440];
const root=process.env.UNIT9_BASE_URL||'http://127.0.0.1:8765';
for(const name of names)for(const width of widths)for(const mode of ['practice','learn','sim'])test(name+' '+width+' '+mode,async({page})=>{
 await page.setViewportSize({width,height:900});
 const response=await page.goto(root+'/physics-'+name+'.html',{waitUntil:'domcontentloaded'});
 expect(response.status()).toBe(200);
 if(mode!=='practice')await page.locator('#elasticNav [data-page="'+mode+'"]').click();
 await expect(page.locator('main')).toHaveAttribute('data-elastic-page',mode);
 await expect(page.locator('#elasticTitle')).toBeVisible();
 await expect(page.locator('#elasticNav button')).toHaveCount(2);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
 if(mode==='learn')await expect(page.locator('#elasticLearn')).toBeVisible();
 if(mode==='sim')await expect(page.locator('#elasticSim')).toBeVisible();
});
for(const name of names)for(const width of widths)test(name+' answer states '+width,async({page})=>{
 await page.setViewportSize({width,height:900});
 await page.goto(root+'/physics-'+name+'.html',{waitUntil:'domcontentloaded'});
 const options=page.locator('#options .option'),check=page.locator('#check');
 await expect(options).toHaveCount(4);
 await expect(check).toBeDisabled();
 await expect(page.locator('#options .selected')).toHaveCount(0);
 await options.first().click();
 await expect(options.first()).toHaveClass(/selected/);
 await expect(check).toBeEnabled();
 await check.click();
 const correct=page.locator('#options .correct');
 await expect(correct).toHaveCount(1);
 const index=await correct.evaluate(el=>Array.from(el.parentElement.children).indexOf(el));
 await page.reload({waitUntil:'domcontentloaded'});
 await options.nth((index+1)%4).click();
 await check.click();
 await expect(options.nth((index+1)%4)).toHaveClass(/wrong/);
 await expect(options.nth(index)).toHaveClass(/correct/);
 await page.reload({waitUntil:'domcontentloaded'});
 await options.nth(index).click();
 await check.click();
 await expect(options.nth(index)).toHaveClass(/correct/);
 await expect(page.locator('#options .wrong')).toHaveCount(0);
});

// Open CAPA: Thermal Conductivity is excluded until its redesign is complete.

const simulatorCases=[
  [
    "temperature",
    [
      [
        {
          "elasticForce": 0
        },
        "273.15 K"
      ],
      [
        {
          "elasticForce": 100
        },
        "212.00 °F"
      ],
      [
        {
          "elasticForce": -273.15
        },
        "0.00 K"
      ],
      [
        {
          "elasticForce": 25
        },
        "77.00 °F"
      ]
    ],
    "298.15 K"
  ],
  [
    "thermal-equilibrium",
    [
      [
        {
          "elasticForce": 80,
          "elasticK": 20
        },
        "50.0 °C"
      ],
      [
        {
          "elasticForce": 20,
          "elasticK": 80
        },
        "Heat flows B → A"
      ],
      [
        {
          "elasticForce": 40,
          "elasticK": 40
        },
        "No net heat flow"
      ],
      [
        {
          "elasticForce": 100,
          "elasticK": 0
        },
        "Heat flows A → B"
      ]
    ],
    "No net heat flow"
  ],
  [
    "zeroth-law",
    [
      [
        {
          "elasticForce": 40,
          "elasticK": 60,
          "tempC": 40
        },
        "A–C: Equal"
      ],
      [
        {
          "elasticForce": 40,
          "elasticK": 60,
          "tempC": 60
        },
        "B–C: Equal"
      ],
      [
        {
          "elasticForce": 20,
          "elasticK": 20,
          "tempC": 40
        },
        "A–B: Equal"
      ],
      [
        {
          "elasticForce": 20,
          "elasticK": 30,
          "tempC": 40
        },
        "A–B: Unequal"
      ]
    ],
    "A–B: Equal"
  ],
  [
    "heat",
    [
      [
        {
          "elasticForce": 1,
          "elasticK": 10
        },
        "41.80 kJ"
      ],
      [
        {
          "elasticForce": 2,
          "elasticK": 10
        },
        "83.60 kJ"
      ],
      [
        {
          "elasticForce": 1,
          "elasticK": 0
        },
        "0.00 kJ"
      ],
      [
        {
          "elasticForce": 5,
          "elasticK": 50
        },
        "1045.00 kJ"
      ]
    ],
    "41.80 kJ"
  ],
  [
    "specific-heat-capacity",
    [
      [
        {
          "elasticForce": 1,
          "elasticK": 5,
          "material": 4180
        },
        "1.20 K"
      ],
      [
        {
          "elasticForce": 1,
          "elasticK": 5,
          "material": 385
        },
        "12.99 K"
      ],
      [
        {
          "elasticForce": 1,
          "elasticK": 5,
          "material": 900
        },
        "5.56 K"
      ],
      [
        {
          "elasticK": 0
        },
        "0.00 K"
      ]
    ],
    "1.20 K"
  ],
  [
    "molar-heat-capacity",
    [
      [
        {
          "elasticForce": 2,
          "elasticK": 10,
          "material": 1.5
        },
        "Internal energy: 249.4 J"
      ],
      [
        {
          "elasticForce": 2,
          "elasticK": 10,
          "material": 2.5
        },
        "Work: 166.3 J"
      ],
      [
        {
          "elasticK": 0
        },
        "Work: 0.0 J"
      ],
      [
        {
          "elasticForce": 1,
          "elasticK": 10,
          "material": 1.5
        },
        "Internal energy: 124.7 J"
      ]
    ],
    "Internal energy: 249.4 J"
  ],
  [
    "calorimetry",
    [
      [
        {
          "elasticForce": 200,
          "elasticK": 300,
          "hotTemp": 80,
          "coldTemp": 20
        },
        "44.00 °C"
      ],
      [
        {
          "elasticForce": 200,
          "elasticK": 200,
          "hotTemp": 80,
          "coldTemp": 20
        },
        "50.00 °C"
      ],
      [
        {
          "hotTemp": 50,
          "coldTemp": 50
        },
        "0.00 kJ"
      ],
      [
        {
          "elasticForce": 100,
          "elasticK": 300,
          "hotTemp": 80,
          "coldTemp": 20
        },
        "35.00 °C"
      ]
    ],
    "44.00 °C"
  ],
  [
    "latent-heat",
    [
      [
        {
          "elasticForce": 1,
          "elasticK": 167,
          "material": 334
        },
        "0.500 kg"
      ],
      [
        {
          "elasticForce": 1,
          "elasticK": 334,
          "material": 334
        },
        "1.000 kg"
      ],
      [
        {
          "elasticForce": 1,
          "elasticK": 400,
          "material": 334
        },
        "Excess heat: 66.0 kJ"
      ],
      [
        {
          "elasticK": 0
        },
        "Transformed mass: 0.000 kg"
      ]
    ],
    "Required: 167.0 kJ"
  ],
  [
    "change-of-state",
    [
      [
        {
          "elasticForce": 1,
          "elasticK": 167,
          "material": "melt"
        },
        "0.500 kg"
      ],
      [
        {
          "elasticForce": 1,
          "elasticK": 334,
          "material": "freeze"
        },
        "Energy removed: 334 kJ"
      ],
      [
        {
          "elasticForce": 1,
          "elasticK": 1128,
          "material": "boil"
        },
        "0.500 kg"
      ],
      [
        {
          "elasticForce": 1,
          "elasticK": 2256,
          "material": "condense"
        },
        "Energy removed: 2256 kJ"
      ]
    ],
    "0.500 kg"
  ],
  [
    "thermal-expansion",
    [
      [
        {
          "elasticForce": 2,
          "elasticK": 50,
          "material": 23
        },
        "Final length: 2.002300"
      ],
      [
        {
          "elasticForce": 2,
          "elasticK": -50,
          "material": 23
        },
        "Final length: 1.997700"
      ],
      [
        {
          "elasticForce": 2,
          "elasticK": 0,
          "material": 23
        },
        "Final length: 2.000000"
      ],
      [
        {
          "elasticForce": 2,
          "elasticK": 100,
          "material": 23
        },
        "Final length: 2.004600"
      ]
    ],
    "Final length: 2.002300"
  ],
  [
    "linear-expansion",
    [
      [
        {
          "elasticForce": 2,
          "elasticK": 50,
          "material": 23
        },
        "Final length: 2.002300"
      ],
      [
        {
          "elasticForce": 2,
          "elasticK": -50,
          "material": 23
        },
        "Final length: 1.997700"
      ],
      [
        {
          "elasticForce": 2,
          "elasticK": 0,
          "material": 23
        },
        "Final length: 2.000000"
      ],
      [
        {
          "elasticForce": 2,
          "elasticK": 100,
          "material": 23
        },
        "Final length: 2.004600"
      ]
    ],
    "Final length: 2.002300"
  ],
  [
    "area-expansion",
    [
      [
        {
          "elasticForce": 2,
          "elasticK": 50,
          "material": 23
        },
        "Final area ≈ 2.004600"
      ],
      [
        {
          "elasticForce": 2,
          "elasticK": -50,
          "material": 23
        },
        "Final area ≈ 1.995400"
      ],
      [
        {
          "elasticForce": 2,
          "elasticK": 0,
          "material": 23
        },
        "Final area ≈ 2.000000"
      ],
      [
        {
          "elasticForce": 2,
          "elasticK": 100,
          "material": 23
        },
        "Final area ≈ 2.009200"
      ]
    ],
    "Final area ≈ 2.004600"
  ],
  [
    "volume-expansion",
    [
      [
        {
          "elasticForce": 2,
          "elasticK": 50,
          "material": 23
        },
        "Final volume ≈ 2.006900"
      ],
      [
        {
          "elasticForce": 2,
          "elasticK": -50,
          "material": 23
        },
        "Final volume ≈ 1.993100"
      ],
      [
        {
          "elasticForce": 2,
          "elasticK": 0,
          "material": 23
        },
        "Final volume ≈ 2.000000"
      ],
      [
        {
          "elasticForce": 2,
          "elasticK": 100,
          "material": 23
        },
        "Final volume ≈ 2.013800"
      ]
    ],
    "Final volume ≈ 2.006900"
  ],
  [
    "anomalous-expansion-of-water",
    [
      [
        {
          "elasticForce": 1,
          "elasticK": 4
        },
        "Density: 1000.000"
      ],
      [
        {
          "elasticForce": 2,
          "elasticK": 4
        },
        "Volume: 2.000000 L"
      ],
      [
        {
          "elasticForce": 1,
          "elasticK": 0
        },
        "Density: 999.868"
      ],
      [
        {
          "elasticForce": 1,
          "elasticK": 20
        },
        "Density: 998.234"
      ]
    ],
    "Density: 1000.000"
  ],
  [
    "conduction",
    [
      [
        {
          "elasticForce": 10,
          "elasticK": 70,
          "material": 400,
          "area": 10
        },
        "200.000 W"
      ],
      [
        {
          "elasticForce": 20,
          "elasticK": 70,
          "material": 400,
          "area": 10
        },
        "100.000 W"
      ],
      [
        {
          "elasticK": 20
        },
        "0.000 W"
      ],
      [
        {
          "elasticForce": 10,
          "elasticK": 70,
          "material": 400,
          "area": 20
        },
        "400.000 W"
      ]
    ],
    "200.000 W"
  ],
  [
    "convection",
    [
      [
        {
          "elasticForce": 0.5,
          "elasticK": 60,
          "material": 10
        },
        "200.00 W"
      ],
      [
        {
          "elasticForce": 1,
          "elasticK": 60,
          "material": 10
        },
        "400.00 W"
      ],
      [
        {
          "elasticK": 20
        },
        "0.00 W"
      ],
      [
        {
          "elasticForce": 0.5,
          "elasticK": 40,
          "material": 10
        },
        "100.00 W"
      ]
    ],
    "200.00 W"
  ],
  [
    "radiation",
    [
      [
        {
          "elasticForce": 1,
          "elasticK": 400,
          "ambient": 300,
          "material": 1
        },
        "Net outward power: 992.32 W"
      ],
      [
        {
          "elasticForce": 1,
          "elasticK": 300,
          "ambient": 300,
          "material": 1
        },
        "Thermal equilibrium"
      ],
      [
        {
          "elasticForce": 1,
          "elasticK": 300,
          "ambient": 400,
          "material": 1
        },
        "Net heat gain"
      ],
      [
        {
          "elasticForce": 1,
          "elasticK": 400,
          "ambient": 300,
          "material": 0.1
        },
        "Net outward power: 99.23 W"
      ]
    ],
    "992.32 W"
  ],
  [
    "newtons-law-of-cooling",
    [
      [
        {
          "elasticForce": 80,
          "elasticK": 0.05,
          "ambient": 20,
          "elapsed": 20
        },
        "42.07 °C"
      ],
      [
        {
          "elapsed": 0
        },
        "80.00 °C"
      ],
      [
        {
          "elasticForce": 40,
          "ambient": 40
        },
        "Cooling rate: 0.000"
      ],
      [
        {
          "elasticK": 0.1
        },
        "Half-time: 6.93 min"
      ]
    ],
    "42.07 °C"
  ],
  [
    "heat-transfer",
    [
      [
        {
          "elasticForce": 350,
          "elasticK": 0.1,
          "ambient": 10,
          "elapsed": 0.9
        },
        "Total: 95.24 W"
      ],
      [
        {
          "elasticForce": 300
        },
        "Total: 0.00 W"
      ],
      [
        {
          "elasticForce": 350,
          "elasticK": 0.1,
          "ambient": 0,
          "elapsed": 0
        },
        "Total: 10.00 W"
      ],
      [
        {
          "elasticForce": 350,
          "elasticK": 0.1,
          "ambient": 10,
          "elapsed": 0
        },
        "Total: 60.00 W"
      ]
    ],
    "95.24 W"
  ]
];
for(const [name,cases,reset] of simulatorCases){
 for(const [i,[inputs,expected]] of cases.entries())test(name+' simulator case '+(i+1),async({page})=>{await page.goto(root+'/physics-'+name+'.html',{waitUntil:'domcontentloaded'});await page.locator('#elasticNav [data-page="sim"]').click();for(const [id,value] of Object.entries(inputs))await page.locator('#'+id).evaluate((el,v)=>{el.value=String(v);el.dispatchEvent(new Event('input',{bubbles:true}));},value);await expect(page.locator('#elasticRead')).toContainText(expected);});
 test(name+' simulator reset or equilibrium action',async({page})=>{await page.goto(root+'/physics-'+name+'.html',{waitUntil:'domcontentloaded'});await page.locator('#elasticNav [data-page="sim"]').click();await page.locator('#elasticForce').evaluate(el=>{el.value=el.min;el.dispatchEvent(new Event('input',{bubbles:true}));});await page.locator('#elasticRelease').click();await expect(page.locator('#elasticRead')).toContainText(reset);});
}
