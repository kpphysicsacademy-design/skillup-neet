const {chromium}=require('playwright');const assert=require('node:assert/strict');const manifest=require('./class10-phase2-manifest.json');const cases={"basic-proportionality-theorem":[[[4,6,8],"EC = AE × DB / AD = 12"],[[4,6,12],"AE = AD × EC / DB = 8"]],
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
(async()=>{assert.equal(Object.keys(cases).length,17);const browser=await chromium.launch();try{for(const {id} of manifest){const ctx=await browser.newContext({serviceWorkers:'block'});await ctx.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());const p=await ctx.newPage();await p.goto('http://127.0.0.1:8765/maths-'+id+'-class10-quiz.html');await p.locator('#tabsimulator').click();for(let mode=0;mode<2;mode++){const [values,expected]=cases[id][mode];await p.locator('#simMode').selectOption(String(mode));const inputs=p.locator('#simFields input:visible');assert.equal(await inputs.count(),values.length,id+' input count');for(let i=0;i<values.length;i++)await inputs.nth(i).fill(String(values[i]));await p.locator('#simCalculate').click();assert.equal(await p.locator('#simOutput').textContent(),expected,id+' mode '+mode);}const [boundaryMode,boundaryValues,boundaryExpected]=({"basic-proportionality-theorem":[0,[0,6,8],"Lengths must be positive."],"distance-formula":[0,[2,3,2,3],"Distance = √(0) = 0"],"section-formula":[0,[0,0,6,9,0,2],"m and n must be positive."],"trigonometric-ratios":[0,[0,4],"Both legs must be positive."],"standard-angle-values":[0,[15],"Choose 0, 30, 45, 60 or 90 degrees."],"trigonometric-identities":[1,[0],"sec²θ = 1.000000; csc²θ = undefined"],"complementary-angles":[0,[90],"Enter an acute angle between 0° and 90°."],"heights-and-distances":[0,[20,90],"Enter a positive length and an acute angle."],"angle-of-elevation-and-depression":[0,[0,10],"Enter two positive finite distances."],"tangents-to-a-circle":[0,[6,6],"Enter positive lengths; centre distance must exceed radius."],"tangent-properties":[0,[6,5],"Enter positive lengths; centre distance must exceed radius."],"sector-and-segment":[0,[6,181],"Enter positive radius and angle greater than 0° and at most 180°."],"composite-figures":[0,[4,4],"Enter valid positive dimensions; outer radius must exceed inner radius."],"combination-of-solids":[1,[3,6,0],"Enter positive finite dimensions."],"frustum-basics":[0,[5,5,4],"Enter positive dimensions with larger radius greater than smaller radius."],"mean-of-grouped-data":[0,[0,10,0,10,20,0,20,30,0],"Total frequency must be positive and totals finite."],"assumed-mean-and-step-deviation":[1,[15,0,10,2,10,25,3,25,35,5],"Enter valid ordered intervals and whole frequencies; step deviation requires equal class widths."]})[id];await p.locator('#simMode').selectOption(String(boundaryMode));const boundaryInputs=p.locator('#simFields input:visible');assert.equal(await boundaryInputs.count(),boundaryValues.length,id+' boundary input count');for(let i=0;i<boundaryValues.length;i++)await boundaryInputs.nth(i).fill(String(boundaryValues[i]));await p.locator('#simCalculate').click();assert.equal(await p.locator('#simOutput').textContent(),boundaryExpected,id+' boundary');console.log('PASS independent simulator fixtures',id);await ctx.close();}}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});