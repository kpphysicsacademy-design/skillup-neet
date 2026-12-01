const {chromium}=require('playwright');const assert=require('node:assert/strict');const manifest=require('./class10-phase2-manifest.json');const cases={
  "distance-formula": [
    [
      [
        0,
        0,
        3,
        4
      ],
      "Distance = √(25) = 5"
    ],
    [
      [
        0,
        0,
        3,
        4
      ],
      "Squared distance = 25"
    ]
  ],
  "section-formula": [
    [
      [
        0,
        0,
        6,
        9,
        1,
        2
      ],
      "P = (2, 3)"
    ],
    [
      [
        0,
        0,
        6,
        9,
        1,
        2
      ],
      "P = (3, 4.5)"
    ]
  ],
  "trigonometric-ratios": [
    [
      [
        3,
        4
      ],
      "sin θ = 0.6; cos θ = 0.8; tan θ = 0.75"
    ],
    [
      [
        3,
        4
      ],
      "θ ≈ 36.869898°"
    ]
  ],
  "standard-angle-values": [
    [
      [
        90
      ],
      "sin = 1; cos = 0; tan = undefined"
    ],
    [
      [
        0
      ],
      "Undefined at 0°: csc and cot"
    ]
  ],
  "trigonometric-identities": [
    [
      [
        45
      ],
      "sin²θ + cos²θ = 1.000000"
    ],
    [
      [
        45
      ],
      "sec²θ = 2.000000; csc²θ = 2.000000"
    ]
  ],
  "complementary-angles": [
    [
      [
        45
      ],
      "Complement = 45°"
    ],
    [
      [
        45
      ],
      "sin θ = 0.707107; cos complement = 0.707107; tan θ = 1.000000; cot complement = 1.000000"
    ]
  ],
  "heights-and-distances": [
    [
      [
        20,
        45
      ],
      "Height above eye level = 20.00 m"
    ],
    [
      [
        20,
        45
      ],
      "Horizontal distance = 20.00 m"
    ]
  ],
  "angle-of-elevation-and-depression": [
    [
      [
        10,
        10
      ],
      "Elevation = 45.00°"
    ],
    [
      [
        10,
        10
      ],
      "Depression = 45.00°"
    ]
  ],
  "tangents-to-a-circle": [
    [
      [
        6,
        10
      ],
      "Tangent length = 8.00 cm"
    ],
    [
      [
        6,
        8
      ],
      "Centre distance = 10.00 cm"
    ]
  ],
  "tangent-properties": [
    [
      [
        5,
        13
      ],
      "Tangent length = 12.00 cm"
    ],
    [
      [
        5,
        12
      ],
      "Centre distance = 13.00 cm"
    ]
  ],
  "sector-and-segment": [
    [
      [
        6,
        90
      ],
      "Sector area = 28.27 cm²; arc length = 9.42 cm"
    ],
    [
      [
        6,
        90
      ],
      "Minor segment = 10.27 cm²; major segment = 102.82 cm²"
    ]
  ],
  "composite-figures": [
    [
      [
        8,
        4
      ],
      "Area = 150.80 cm²"
    ],
    [
      [
        8,
        4
      ],
      "Area = 44.57 cm²"
    ]
  ],
  "combination-of-solids": [
    [
      [
        3,
        6
      ],
      "Volume = 226.19 cm³; exposed area = 197.92 cm²"
    ],
    [
      [
        3,
        6,
        4
      ],
      "Volume = 207.35 cm³; exposed area = 188.50 cm²"
    ]
  ],
  "frustum-basics": [
    [
      [
        5,
        2,
        4
      ],
      "Volume = 163.36 cm³; slant height = 5.00 cm"
    ],
    [
      [
        5,
        2,
        4
      ],
      "Curved area = 109.96 cm²; total area = 201.06 cm²"
    ]
  ],
  "mean-of-grouped-data": [
    [
      [
        0,
        10,
        2,
        10,
        20,
        3,
        20,
        30,
        5
      ],
      "Estimated mean = 18.00"
    ],
    [
      [
        0,
        10,
        2,
        10,
        20,
        3,
        20,
        30,
        5
      ],
      "Weighted total = 180.00; total frequency = 10"
    ]
  ],
  "assumed-mean-and-step-deviation": [
    [
      [
        15,
        0,
        10,
        2,
        10,
        20,
        3,
        20,
        30,
        5
      ],
      "Assumed mean mean = 18.00; weighted sum = 30.00"
    ],
    [
      [
        15,
        0,
        10,
        2,
        10,
        20,
        3,
        20,
        30,
        5
      ],
      "Step deviation mean = 18.00; weighted sum = 3.00"
    ]
  ]
};
(async()=>{assert.equal(Object.keys(cases).length,16);const browser=await chromium.launch();try{for(const {id} of manifest){const ctx=await browser.newContext({serviceWorkers:'block'});await ctx.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());const p=await ctx.newPage();await p.goto('http://127.0.0.1:8765/maths-'+id+'-class10-quiz.html');await p.locator('#tabsimulator').click();for(let mode=0;mode<2;mode++){const [values,expected]=cases[id][mode];await p.locator('#simMode').selectOption(String(mode));const inputs=p.locator('#simFields input:visible');assert.equal(await inputs.count(),values.length,id+' input count');for(let i=0;i<values.length;i++)await inputs.nth(i).fill(String(values[i]));await p.locator('#simCalculate').click();assert.equal(await p.locator('#simOutput').textContent(),expected,id+' mode '+mode);}console.log('PASS independent simulator fixtures',id);await ctx.close();}}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});