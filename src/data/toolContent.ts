export interface ToolContent {
  howToUse?: string[];
  note?: string;
}

export const toolContent: Record<string, ToolContent> = {
  "area-calculator": {
    "howToUse": [
      "Select the 2D shape you want to calculate.",
      "Enter the required dimensions for that specific shape.",
      "Select Calculate Area to view the result."
    ]
  },
  "area-converter": {
    "howToUse": [
      "Select your starting and target units.",
      "Enter the value you want to convert.",
      "The converted result will update instantly."
    ]
  },
  "ascii-converter": {
    "howToUse": [
      "Enter your text string.",
      "Select Convert to ASCII & Hex to view the decimal and hexadecimal values."
    ]
  },
  "bandwidth-calculator": {
    "howToUse": [
      "Enter the file size and internet download speed.",
      "Select Download Duration to view the estimated download time."
    ]
  },
  "base-converter": {
    "howToUse": [
      "Enter your input value and select its current base.",
      "Select Convert Bases to view the equivalent binary, octal, decimal, and hexadecimal values."
    ]
  },
  "binary-arithmetic-calculator": {
    "howToUse": [
      "Enter the binary a, operation and binary b.",
      "Select Compute Binary Arithmetic to view the binary result."
    ]
  },
  "binomial-distribution-calculator": {
    "howToUse": [
      "Enter the number of trials, probability of success and number of successes.",
      "Select Binomial Probability to view the exact probability p(x = k)."
    ]
  },
  "bitwise-calculator": {
    "howToUse": [
      "Enter the operand a and operand b.",
      "Select Bitwise Logic to view the calculated result."
    ]
  },
  "bmi-calculator": {
    "howToUse": [
      "Enter the weight and height.",
      "Select BMI to view the body mass index (bmi)."
    ]
  },
  "bmr-calculator": {
    "howToUse": [
      "Enter the gender, age, weight, height and activity level.",
      "Select Daily Caloric Needs to view the total daily energy expenditure (tdee)."
    ]
  },
  "buffer-ph-calculator": {
    "howToUse": [
      "Enter the pka of weak acid, conjugate base conc [a-] and weak acid conc [ha].",
      "Select Buffer pH (Henderson-Hasselbalch) to view the buffer ph."
    ]
  },
  "calorimetry-calculator": {
    "howToUse": [
      "Enter the mass, specific heat capacity and temperature change.",
      "Select Heat Energy (q) to view the heat energy transferred (q = mcδt)."
    ]
  },
  "case-converter": {
    "howToUse": [
      "Enter the input text.",
      "The converted result will update instantly."
    ]
  },
  "cell-potential-calculator": {
    "howToUse": [
      "Enter the cathode standard potential and anode standard potential.",
      "Select Standard Cell Potential to view the standard cell potential (e°_cell = e°_cat - e°_an)."
    ]
  },
  "chemical-equation-balancer": {
    "howToUse": [
      "Enter the unbalanced chemical equation.",
      "Select Balance to view the balanced chemical equation."
    ]
  },
  "chemical-kinetics-calculator": {
    "howToUse": [
      "Enter the reaction order, initial conc [a]₀, rate constant and time.",
      "Select Concentration & Half-Life to view the remaining conc [a] at time t."
    ]
  },
  "chi-square-calculator": {
    "howToUse": [
      "Enter the observed frequencies and expected frequencies.",
      "Select Chi-Square Test Statistic to view the chi-square statistic (χ²) and degrees of freedom (df)."
    ]
  },
  "circle-calculator": {
    "howToUse": [
      "Enter the radius and sector angle θ.",
      "Select Circle Metrics to view the total circle area (πr²)."
    ]
  },
  "circuit-calculator": {
    "howToUse": [
      "Enter the resistor values.",
      "Select Equivalent Circuit Resistance to view the series equivalent (r_eq = σ rᵢ) and parallel equivalent (1/r_eq = σ 1/rᵢ)."
    ]
  },
  "circular-motion-calculator": {
    "howToUse": [
      "Enter the radius, linear speed and mass.",
      "Select Centripetal Force to view the centripetal force (fc = mv²/r)."
    ]
  },
  "compound-interest-calculator": {
    "howToUse": [
      "Enter the initial principal, monthly contribution, annual interest rate, term and compounding.",
      "Select Compound Growth to view the future ending balance."
    ]
  },
  "confidence-interval-calculator": {
    "howToUse": [
      "Enter the sample mean, sample standard deviation, sample size and confidence level.",
      "Select Confidence Interval to view the confidence interval range."
    ]
  },
  "coulombs-law-calculator": {
    "howToUse": [
      "Enter the charge 1, charge 2 and separation distance.",
      "Select Electrostatic Force to view the electrostatic force (f = k·|q₁q₂|/r²)."
    ]
  },
  "date-difference-calculator": {
    "howToUse": [
      "Enter the start date, end date and include end date in total count.",
      "Select Date Difference to view the total duration."
    ]
  },
  "density-calculator": {
    "howToUse": [
      "Enter the mass and volume.",
      "Select Density to view the density (ρ = m / v)."
    ]
  },
  "derivative-calculator": {
    "howToUse": [
      "Enter the function f.",
      "Select Differentiate to view the first derivative f'(x) and second derivative f''(x)."
    ]
  },
  "differential-equations-calculator": {
    "howToUse": [
      "Enter the first-order ode standard form, rate constant / parameter and initial condition y.",
      "Select Solve Differential Equation to view the particular solution y(x)."
    ]
  },
  "discount-calculator": {
    "howToUse": [
      "Enter the original price, primary discount, additional coupon / promo and sales tax.",
      "Select Final Price to view the final price after tax."
    ]
  },
  "dna-sequence-analyzer": {
    "howToUse": [
      "Enter the 5' to 3' dna sequence.",
      "Select Analyze Sequence to view the complementary strand (3' → 5') and mrna transcript (5' → 3') and gc content % and estimated melting temp (tm)."
    ]
  },
  "empirical-formula-calculator": {
    "howToUse": [
      "Enter the carbon %, hydrogen % and oxygen %.",
      "Select Determine Empirical Formula to view the empirical formula."
    ]
  },
  "exponent-calculator": {
    "howToUse": [
      "Enter the base and exponent.",
      "Select Power to view the result (bˣ)."
    ]
  },
  "final-grade-calculator": {
    "howToUse": [
      "Enter the current grade, desired target grade and final exam weight.",
      "Select Required Score to view the required final exam score."
    ]
  },
  "force-calculator": {
    "howToUse": [
      "Enter the mass and acceleration.",
      "Select Net Force to view the net force (f = m · a)."
    ]
  },
  "fraction-calculator": {
    "howToUse": [
      "Enter your required values.",
      "Select Fraction to view the result fraction."
    ]
  },
  "free-fall-calculator": {
    "howToUse": [
      "Enter the drop height.",
      "Select Free Fall Metrics to view the impact velocity (v = √(2gh))."
    ]
  },
  "friction-calculator": {
    "howToUse": [
      "Enter the coefficient of friction, mass of object and incline angle.",
      "Select Friction Force to view the friction force (f = μ · n)."
    ]
  },
  "grade-converter": {
    "howToUse": [
      "Select your current grading format (e.g., Letter Grade, Percentage).",
      "Enter your grade value.",
      "Select Convert Grade to view the equivalent scores across other formats."
    ]
  },
  "gravitational-force-calculator": {
    "howToUse": [
      "Enter the mass 1, mass 2 and distance.",
      "Select Gravitational Force to view the gravitational attraction (f = g·m₁m₂/r²)."
    ]
  },
  "half-life-calculator": {
    "howToUse": [
      "Enter the initial quantity, half-life and elapsed time.",
      "Select Remaining Quantity to view the remaining amount (n(t))."
    ]
  },
  "hardy-weinberg-calculator": {
    "howToUse": [
      "Enter the recessive genotype frequency.",
      "Select Allele & Genotype Frequencies to view the allele frequencies."
    ]
  },
  "harmonic-motion-calculator": {
    "howToUse": [
      "Enter the oscillator type, mass and spring constant.",
      "Select Period & Frequency to view the oscillation period (t)."
    ]
  },
  "hourly-to-salary-calculator": {
    "howToUse": [
      "Enter the hourly wage, hours worked per week and weeks worked per year.",
      "Select Salary Equivalents to view the equivalent annual salary."
    ]
  },
  "ideal-gas-law": {
    "howToUse": [
      "Select the variable you want to solve for (Pressure, Volume, Temperature, or Moles).",
      "Enter the known values for the remaining three variables.",
      "Select Calculate to view the missing value."
    ]
  },
  "inflation-calculator": {
    "howToUse": [
      "Enter the initial amount, annual inflation rate and time horizon.",
      "Select Inflation Impact to view the future equivalent cost."
    ]
  },
  "integral-calculator": {
    "howToUse": [
      "Enter the integrand function f, lower limit and upper limit.",
      "Select Compute Definite & Indefinite Integral to view the indefinite integral ∫ f(x) dx and definite value ∫ₐᵇ f(x) dx."
    ]
  },
  "kinematics-calculator": {
    "howToUse": [
      "Select the kinematic variable you need to calculate.",
      "Enter the known values for the remaining parameters.",
      "Select Calculate Motion Parameters to view the missing value."
    ]
  },
  "lcm-gcd-calculator": {
    "howToUse": [
      "Enter the enter integers separated by commas.",
      "Select LCM & GCD to view the gcd / hcf (greatest common divisor) and lcm (least common multiple)."
    ]
  },
  "length-converter": {
    "howToUse": [
      "Select your starting and target units.",
      "Enter the value you want to convert.",
      "The converted result will update instantly."
    ]
  },
  "lens-mirror-calculator": {
    "howToUse": [
      "Enter the focal length and object distance.",
      "Select Image Properties to view the image distance (d_i)."
    ]
  },
  "limit-calculator": {
    "howToUse": [
      "Enter the function f and approaching point.",
      "Select Evaluate Limit to view the two-sided limit lim x→c f(x)."
    ]
  },
  "linear-regression-calculator": {
    "howToUse": [
      "Enter the x values and y values.",
      "Select Fit Linear Regression Model to view the line of best fit (y = mx + b) and correlation & determination."
    ]
  },
  "logarithm-calculator": {
    "howToUse": [
      "Enter the number and base.",
      "Select Logarithm to view the logarithm result (log_b(x))."
    ]
  },
  "margin-markup-calculator": {
    "howToUse": [
      "Enter the cost price and selling / revenue price.",
      "Select Margins to view the gross profit."
    ]
  },
  "marks-percentage-calculator": {
    "howToUse": [
      "Enter the marks obtained and total maximum marks.",
      "Select Percentage to view the calculated percentage."
    ]
  },
  "matrix-calculator": {
    "howToUse": [
      "Enter the matrix a and matrix b.",
      "Select Multiply Matrices (A × B) to view the product matrix (a × b)."
    ]
  },
  "matrix-inverse-calculator": {
    "howToUse": [
      "Enter the 2×2 matrix a.",
      "Select Inverse Matrix to view the inverse matrix a⁻¹."
    ]
  },
  "molar-mass-calculator": {
    "howToUse": [
      "Enter the chemical formula.",
      "Select Compute to view the molar mass."
    ]
  },
  "molarity-calculator": {
    "howToUse": [
      "Enter the solute mass, molar mass and solution volume.",
      "Select Molarity to view the solution concentration (m)."
    ]
  },
  "moles-converter": {
    "howToUse": [
      "Enter the molar mass of the substance and the amount in grams.",
      "Select Convert to Moles & Particles to view the resulting moles and number of molecules."
    ]
  },
  "momentum-collision-calculator": {
    "howToUse": [
      "Enter the mass and initial velocity.",
      "Select Elastic & Inelastic Collisions to view the elastic post-collision velocities and perfect inelastic (stick together)."
    ]
  },
  "numerical-integration-calculator": {
    "howToUse": [
      "Enter the function f, lower, upper and even subintervals.",
      "Select Compute Simpson's & Trapezoidal to view the simpson's 1/3 rule approximation."
    ]
  },
  "ohms-law-calculator": {
    "howToUse": [
      "Enter any two known values (Voltage, Current, Resistance, or Power).",
      "Select Calculate to find the remaining two missing values."
    ]
  },
  "partial-derivative-calculator": {
    "howToUse": [
      "Enter the multivariable function f.",
      "Select First & Second Partial Derivatives to view the ∂f / ∂x (treat y as constant) and ∂f / ∂y (treat x as constant) and ∂²f / ∂x² and mixed ∂²f / ∂x∂y (clairaut's)."
    ]
  },
  "percent-composition-calculator": {
    "howToUse": [
      "Enter the chemical formula.",
      "The mass percent composition will update automatically as you type."
    ]
  },
  "percentage-calculator": {
    "howToUse": [
      "Enter the what is x% of y? and x is what percent of y?.",
      "Select Percentages to view the result 1 (x% of y) and result 2 (percentage)."
    ]
  },
  "percentage-change-calculator": {
    "howToUse": [
      "Enter the initial value and final value.",
      "Select Change to view the percentage change."
    ]
  },
  "percentile-calculator": {
    "howToUse": [
      "Enter the dataset and percentile rank.",
      "Select Percentile Value to view the 75th percentile (q₃)."
    ]
  },
  "permutations-combinations-calculator": {
    "howToUse": [
      "Enter the total items and selected items.",
      "Select nPr & nCr to view the combinations ncr (order does not matter) and permutations npr (order does matter)."
    ]
  },
  "ph-calculator": {
    "howToUse": [
      "Enter the hydrogen ion [h+].",
      "Select pH & pOH to view the calculated ph (-log [h+])."
    ]
  },
  "poisson-distribution-calculator": {
    "howToUse": [
      "Enter the average rate and number of occurrences.",
      "Select Poisson Probability to view the exact probability p(x = k)."
    ]
  },
  "polynomial-calculator": {
    "howToUse": [
      "Enter the polynomial p and evaluate p.",
      "Select Analyze Polynomial to view the evaluation p(x)."
    ]
  },
  "pomodoro-timer": {
    "howToUse": [
      "Enter your known values.",
      "The focus session will update automatically as you type."
    ]
  },
  "pressure-buoyancy-calculator": {
    "howToUse": [
      "Enter the fluid density, depth / submerged height and displaced volume.",
      "Select Pressure & Buoyant Force to view the hydrostatic pressure (p = ρgh)."
    ]
  },
  "prime-factorization-calculator": {
    "howToUse": [
      "Enter the enter integer.",
      "Select Factorize Integer to view the prime factorization."
    ]
  },
  "probability-calculator": {
    "howToUse": [
      "Enter the probability of event a: p and probability of event b: p.",
      "Select Joint Probabilities to view the calculated result."
    ]
  },
  "projectile-motion-calculator": {
    "howToUse": [
      "Enter the initial velocity, launch angle and initial launch height.",
      "Select Trajectory to view the horizontal range (r)."
    ]
  },
  "punnett-square": {
    "howToUse": [
      "Enter the parent 1 genotype and parent 2 genotype.",
      "Select Generate Punnett Square to view the 2×2 punnett grid."
    ]
  },
  "random-number-generator": {
    "howToUse": [
      "Enter the minimum value, maximum value and quantity of numbers.",
      "The generated result will update automatically as you type."
    ]
  },
  "ratio-calculator": {
    "howToUse": [
      "Enter the proportion solver.",
      "Select Solve Ratio to view the solved value (d)."
    ]
  },
  "reading-time-calculator": {
    "howToUse": [
      "Enter the word count and reading speed.",
      "Select Reading Time to view the estimated silent reading time."
    ]
  },
  "rent-split-calculator": {
    "howToUse": [
      "Enter the total apartment rent and split model.",
      "Select Recalculate Shares to view the calculated result."
    ]
  },
  "rref-calculator": {
    "howToUse": [
      "Enter the 2×3 augmented matrix.",
      "Select Compute RREF (Gauss-Jordan) to view the reduced row echelon form."
    ]
  },
  "sales-tax-calculator": {
    "howToUse": [
      "Enter the pre-tax amount, sales tax rate and quantity.",
      "Select Sales Tax to view the total gross price (tax included)."
    ]
  },
  "sample-size-calculator": {
    "howToUse": [
      "Enter the margin of error, confidence level and total population size.",
      "Select Required Sample Size to view the recommended sample size (n)."
    ]
  },
  "scientific-notation-calculator": {
    "howToUse": [
      "Enter the standard decimal number.",
      "Select Convert Formats to view the scientific notation (a × 10ⁿ)."
    ]
  },
  "sequence-series-calculator": {
    "howToUse": [
      "Select the progression type (Arithmetic or Geometric).",
      "Enter the first term, number of terms, and the common difference or ratio.",
      "Select Calculate Sequence to view the n-th term and sum."
    ]
  },
  "set-calculator": {
    "howToUse": [
      "Enter the set a and set b.",
      "Select Set Operations to view the union (a ∪ b) and intersection (a ∩ b) and difference (a  b) and symmetric difference (a δ b)."
    ]
  },
  "significant-figures-calculator": {
    "howToUse": [
      "Enter the input number and round to sig figs.",
      "Select Count & Round Sig Figs to view the significant figures count."
    ]
  },
  "simple-interest-calculator": {
    "howToUse": [
      "Enter the principal amount, annual interest rate and time period.",
      "Select Interest to view the total simple interest (i)."
    ]
  },
  "simultaneous-equations-solver": {
    "howToUse": [
      "Enter your required values.",
      "Select Solve Linear System to view the solution set and determinant (d)."
    ]
  },
  "speed-converter": {
    "howToUse": [
      "Select your starting and target units.",
      "Enter the value you want to convert.",
      "The converted result will update instantly."
    ]
  },
  "standard-deviation-calculator": {
    "howToUse": [
      "Enter the enter numbers.",
      "Select Standard Deviation to view the sample standard deviation (s) and population standard deviation (σ)."
    ]
  },
  "statistics-calculator": {
    "howToUse": [
      "Enter the dataset values.",
      "Select Summary Statistics to view the calculated result."
    ]
  },
  "stoichiometry-calculator": {
    "howToUse": [
      "Enter the reactant a moles and stoichiometric ratio.",
      "Select Stoichiometric Product to view the required product b moles."
    ]
  },
  "student-budget-calculator": {
    "howToUse": [
      "Enter the scholarship / aid, part-time job, rent & housing, food & groceries, books & courseware, transportation and personal & leisure.",
      "Select Monthly Budget to view the net monthly cashflow."
    ]
  },
  "subnet-calculator": {
    "howToUse": [
      "Enter the ipv4 address and cidr subnet prefix.",
      "Select Subnet to view the subnet allocation."
    ]
  },
  "target-heart-rate-calculator": {
    "howToUse": [
      "Enter the age and resting heart rate.",
      "Select Training Zones to view the heart rate training zones."
    ]
  },
  "target-marks-calculator": {
    "howToUse": [
      "Enter the target overall percentage, total academic marks / max score, marks scored so far and max marks of completed assessments.",
      "Select Target Marks to view the required score on remaining tests."
    ]
  },
  "taylor-series-calculator": {
    "howToUse": [
      "Enter the standard function f and order / degree.",
      "Select Generate Maclaurin Series to view the series polynomial pₙ(x) (center a = 0)."
    ]
  },
  "temperature-converter": {
    "howToUse": [
      "Select your starting and target units.",
      "Enter the value you want to convert.",
      "The converted result will update instantly."
    ]
  },
  "time-converter": {
    "howToUse": [
      "Select your starting and target units.",
      "Enter the value you want to convert.",
      "The converted result will update instantly."
    ]
  },
  "tip-bill-split-calculator": {
    "howToUse": [
      "Enter the bill total, tip percentage and number of people.",
      "Select Split to view the per person share."
    ]
  },
  "torque-calculator": {
    "howToUse": [
      "Enter the applied force, lever arm length and angle θ.",
      "Select Torque to view the resulting torque (τ = r·f·sin θ)."
    ]
  },
  "triangle-area-calculator": {
    "howToUse": [
      "Select your calculation method based on your known dimensions.",
      "Enter the required side lengths, base, or height.",
      "Select Calculate Area to view the triangle's area."
    ]
  },
  "triangle-calculator": {
    "howToUse": [
      "Enter the triangle side lengths, side a, side b and side c.",
      "Select Solve Triangle Angles & Area to view the angles (a, b, c)."
    ]
  },
  "trigonometric-calculator": {
    "howToUse": [
      "Enter the angle and angle unit.",
      "Select Trig Values to view the calculated result."
    ]
  },
  "truth-table-generator": {
    "howToUse": [
      "Enter the boolean logic gate.",
      "Select Generate Truth Table to view the calculated result."
    ]
  },
  "twos-complement-calculator": {
    "howToUse": [
      "Enter the signed decimal integer.",
      "Select Two's Complement to view the 8-bit representation."
    ]
  },
  "unit-circle-calculator": {
    "howToUse": [
      "Enter the standard angle θ.",
      "Select Inspect Angle Coordinates to view the unit circle coordinates (cos θ, sin θ)."
    ]
  },
  "vector-calculator": {
    "howToUse": [
      "Enter the vector a and vector b.",
      "Select Vector Operations to view the dot product (a · b)."
    ]
  },
  "volume-converter": {
    "howToUse": [
      "Select your starting and target units.",
      "Enter the value you want to convert.",
      "The converted result will update instantly."
    ]
  },
  "volume-surface-area-calculator": {
    "howToUse": [
      "Enter the 3d solid, radius and height.",
      "Select Volume & Surface Area to view the volume (v)."
    ]
  },
  "water-intake-calculator": {
    "howToUse": [
      "Enter the body weight and daily exercise.",
      "Select Daily Water Goal to view the recommended daily hydration."
    ]
  },
  "wave-speed-calculator": {
    "howToUse": [
      "Enter the frequency and wavelength.",
      "Select Wave Speed to view the wave speed (v = f · λ)."
    ]
  },
  "weight-converter": {
    "howToUse": [
      "Select your starting and target units.",
      "Enter the value you want to convert.",
      "The converted result will update instantly."
    ]
  },
  "weighted-grade-calculator": {
    "howToUse": [
      "Enter your required values.",
      "Select Grade to view the overall weighted score and letter grade."
    ]
  },
  "word-counter": {
    "howToUse": [
      "Enter the paste or type your text.",
      "The result will update automatically as you type."
    ]
  },
  "words-to-pages-calculator": {
    "howToUse": [
      "Enter the word count, line spacing, font size and font family.",
      "Select Page Count to view the estimated standard pages."
    ]
  },
  "work-energy-calculator": {
    "howToUse": [
      "Enter the mass, velocity and height.",
      "Select Kinetic & Potential Energy to view the kinetic energy (ke = ½mv²)."
    ]
  },
  "z-score-calculator": {
    "howToUse": [
      "Enter the raw score, population mean and standard deviation.",
      "Select Z-Score to view the standardized z-score."
    ]
  },
  "cgpa-percentage-calculator": {
    "howToUse": [
      "Enter your current CGPA on the 10-point scale.",
      "Select your university's multiplier or enter a custom multiplier if needed.",
      "Select Calculate to see the converted percentage."
    ],
    "note": "A 9.5 multiplier is standard for many Indian boards, though some universities use a direct 10.0 multiplier."
  },
  "gpa-calculator": {
    "howToUse": [
      "Add each course and select its expected or current grade.",
      "Enter the credit hours assigned to each course.",
      "Review the calculated semester GPA after all courses are entered."
    ]
  },
  "attendance-calculator": {
    "howToUse": [
      "Enter the total classes held so far and the classes you actually attended.",
      "Enter your university's required attendance percentage.",
      "Select Calculate to see how many classes you can afford to miss, or how many you need to attend to hit the target."
    ]
  },
  "student-loan-calculator": {
    "howToUse": [
      "Enter the total loan amount.",
      "Enter the annual interest rate and repayment period in years.",
      "Select Calculate to review the estimated monthly EMI and total interest."
    ]
  },
  "quadratic-formula-calculator": {
    "howToUse": [
      "Enter coefficients a, b, and c from your equation.",
      "Select Calculate to see the resulting roots."
    ]
  },
  "text-analyzer": {
    "howToUse": [
      "Paste or upload your text to inspect live word, character, sentence, and paragraph counts.",
      "Review estimated reading/speaking duration and top keywords excluding common stop words."
    ]
  },
  "character-counter": {
    "howToUse": [
      "Type or paste text to view characters with and without spaces.",
      "Compare against built-in platform limits or set a custom target character budget."
    ]
  },
  "sentence-counter": {
    "howToUse": [
      "Paste your paragraph or essay draft into the text field.",
      "Inspect average words per sentence and review the per-sentence word count list."
    ]
  },
  "paragraph-counter": {
    "howToUse": [
      "Paste multi-paragraph text separated by blank lines.",
      "Check overall paragraph density and per-paragraph word/character counts."
    ]
  },
  "line-counter": {
    "howToUse": [
      "Paste code, logs, or lists into the input box.",
      "See total lines, non-empty lines, blank lines, and longest line length."
    ]
  },
  "duplicate-word-finder": {
    "howToUse": [
      "Paste your draft to catch accidental consecutive repeats such as 'the the'.",
      "Adjust the minimum threshold or stop-word filter to spot overused terms."
    ]
  },
  "repeated-phrase-finder": {
    "howToUse": [
      "Choose your target phrase length (2 to 5 words) and minimum recurrence threshold.",
      "Paste text to rank repeated phrases by frequency."
    ]
  },
  "remove-duplicate-lines": {
    "howToUse": [
      "Paste your line-by-line list into the input box.",
      "Toggle case sensitivity or whitespace trimming to keep only unique entries."
    ]
  },
  "sort-lines": {
    "howToUse": [
      "Paste items on separate lines and pick alphabetical, numeric, or length order.",
      "Optionally enable deduplication before copying or downloading the sorted output."
    ]
  },
  "reverse-lines": {
    "howToUse": [
      "Paste multi-line text to invert line order from bottom to top.",
      "Copy the reversed result or use it as input for further cleanup."
    ]
  },
  "remove-empty-lines": {
    "howToUse": [
      "Paste text containing blank or whitespace-only gaps.",
      "Copy the compact output with empty lines removed."
    ]
  },
  "shuffle-lines": {
    "howToUse": [
      "Paste a list of study prompts, names, or items on separate lines.",
      "Click Reshuffle Lines anytime to generate a new random order."
    ]
  },
  "trim-whitespace": {
    "howToUse": [
      "Select whether to trim leading spaces, trailing spaces, or both.",
      "Paste your text to strip excess edge whitespace on every line."
    ]
  },
  "remove-extra-spaces": {
    "howToUse": [
      "Paste text containing doubled spaces or stray tabs.",
      "Collapse extra whitespace while optionally preserving paragraph line breaks."
    ]
  },
  "text-cleaner": {
    "howToUse": [
      "Select the cleanup rules you want to apply (trimming, extra spaces, blank lines, HTML, or quotes).",
      "Paste raw text on the left and copy the cleaned output on the right."
    ]
  },
  "find-replace": {
    "howToUse": [
      "Enter a search string or enable Use Regex for pattern matching.",
      "Type your replacement string and review the match count and updated output."
    ]
  },
  "text-diff": {
    "howToUse": [
      "Paste the original text on the left and the revised version on the right.",
      "Toggle whitespace or case options and inspect added or removed lines."
    ]
  },
  "lorem-ipsum": {
    "howToUse": [
      "Choose paragraphs, sentences, words, or list items and adjust the quantity.",
      "Copy plain text or HTML-wrapped output for your layout."
    ]
  },
  "strip-html-tags": {
    "howToUse": [
      "Paste HTML source code into the input panel.",
      "Preserve line breaks or decode HTML entities as needed before copying plain text."
    ]
  },
  "smart-quotes": {
    "howToUse": [
      "Choose whether to straighten curly quotes for code/CSV or convert straight quotes to typographic quotes.",
      "Copy the normalized output immediately."
    ]
  },
  "line-numbers": {
    "howToUse": [
      "Choose a numbering format and starting index, or pick Remove to strip existing numbers.",
      "Copy or download your numbered snippet."
    ]
  },
  "extract-urls": {
    "howToUse": [
      "Paste text or markup containing links.",
      "Toggle Domains only or Unique only to extract a clean list of URLs."
    ]
  },
  "extract-emails": {
    "howToUse": [
      "Paste text containing email addresses.",
      "Enable deduplication and alphabetical sorting to clean up the extracted list."
    ]
  },
  "extract-hashtags": {
    "howToUse": [
      "Paste captions or social threads to extract all #hashtags.",
      "Optionally strip the # prefix or deduplicate tags."
    ]
  },
  "extract-mentions": {
    "howToUse": [
      "Paste comments or notes to pull every @handle.",
      "Optionally strip the @ prefix or sort extracted handles."
    ]
  },
  "extract-numbers": {
    "howToUse": [
      "Paste text mixed with figures, prices, or measurements.",
      "Inspect all extracted numbers along with their live sum and average."
    ]
  },
  "extract-phone-numbers": {
    "howToUse": [
      "Paste notes or directories containing phone numbers.",
      "Extract matching local and international numbers cleanly."
    ]
  },
  "markdown-editor": {
    "howToUse": [
      "Write Markdown in the editor or use the formatting toolbar buttons.",
      "Preview the rendered output side by side and export as .md or .html."
    ]
  },
  "markdown-preview": {
    "howToUse": [
      "Paste or open a Markdown file to view sanitized GitHub-style formatting.",
      "Copy clean HTML or export the previewed document."
    ]
  },
  "markdown-to-html": {
    "howToUse": [
      "Paste Markdown syntax on the left.",
      "Switch between the raw HTML output and Rendered Preview tab on the right."
    ]
  },
  "html-to-markdown": {
    "howToUse": [
      "Paste HTML headings, lists, links, and inline markup.",
      "Copy the converted Markdown syntax or download as a .md file."
    ]
  },
  "markdown-toc": {
    "howToUse": [
      "Paste your Markdown document and pick the maximum heading depth.",
      "Copy the generated nested anchor link list for your README or guide."
    ]
  },
  "markdown-link-extractor": {
    "howToUse": [
      "Paste Markdown text containing inline links.",
      "Choose Markdown list, raw URLs, or CSV export format."
    ]
  },
  "markdown-formatter": {
    "howToUse": [
      "Paste unformatted or inconsistent Markdown.",
      "Normalize heading spacing, list bullets, and extra blank lines instantly."
    ]
  },
  "markdown-diff": {
    "howToUse": [
      "Paste the previous Markdown draft on the left and the updated draft on the right.",
      "Inspect every added and deleted line."
    ]
  },
  "text-redactor": {
    "howToUse": [
      "Toggle built-in PII detectors (emails, phone numbers, IPs, keys, cards) or add custom sensitive words.",
      "Paste your text and copy the masked output safely."
    ],
    "note": "All redaction runs 100% locally in your browser; nothing is transmitted externally."
  },
  "encrypt-text": {
    "howToUse": [
      "Enter a strong passphrase and paste the sensitive note you want to protect.",
      "Generate an AES-GCM ciphertext token that can only be unlocked with the exact passphrase."
    ],
    "note": "Uses browser Web Crypto (AES-GCM 256 with PBKDF2-SHA256). Keep your passphrase safe—it cannot be recovered."
  },
  "decrypt-text": {
    "howToUse": [
      "Paste the AES-GCM encrypted payload generated by Encrypt Text.",
      "Enter your passphrase to decrypt and read the original text locally."
    ]
  },
  "fancy-text-generator": {
    "howToUse": [
      "Type your text once at the top.",
      "Browse 17 Unicode styles below and click Copy on any card."
    ]
  },
  "bold-text-generator": {
    "howToUse": [
      "Select Bold Serif, Bold Sans, or Bold Italic.",
      "Type your message and copy the generated Unicode characters."
    ]
  },
  "italic-text-generator": {
    "howToUse": [
      "Pick Italic or Bold Italic style.",
      "Type text and copy the slanted Unicode output."
    ]
  },
  "cursive-text-generator": {
    "howToUse": [
      "Choose Cursive Script or Bold Cursive.",
      "Type text and copy the flowing Unicode lettering."
    ]
  },
  "strikethrough-text": {
    "howToUse": [
      "Choose Strikethrough or Underline combining decoration.",
      "Paste text and copy the decorated Unicode characters."
    ]
  },
  "upside-down-text": {
    "howToUse": [
      "Type plain text into the input panel.",
      "Copy the flipped Unicode characters from the output box."
    ]
  },
  "small-caps-text": {
    "howToUse": [
      "Enter text to convert into Unicode small capitals.",
      "Copy the styled output for titles, captions, or profiles."
    ]
  },
  "bubble-text": {
    "howToUse": [
      "Pick Circled, Dark Bubble, or Squared Unicode lettering.",
      "Copy the converted symbols directly."
    ]
  },
  "fancy-to-plain-text": {
    "howToUse": [
      "Paste stylized Unicode fonts copied from social media or generators.",
      "Convert them cleanly back into standard searchable ASCII characters."
    ]
  },
  "csv-studio": {
    "howToUse": [
      "Upload a CSV/TSV file or click Sample to load tabular records.",
      "Switch between Table Preview, Column Stats, Quick Clean, Chart, and JSON Export tabs."
    ]
  },
  "csv-analyzer": {
    "howToUse": [
      "Upload or paste CSV rows with headers.",
      "Inspect inferred column types, missing counts, unique cardinality, mean/median, and IQR outliers."
    ]
  },
  "csv-cleaner": {
    "howToUse": [
      "Select cleanup options (trim whitespace, deduplicate rows, drop blanks, or adjust casing).",
      "Preview the cleaned table and copy or download the updated CSV."
    ]
  },
  "csv-chart": {
    "howToUse": [
      "Paste CSV data or upload a file, then choose Bar, Line, Pie, Scatter, or Histogram.",
      "Pick your X and Y columns and click Download PNG to save the chart."
    ]
  },
  "csv-duplicates": {
    "howToUse": [
      "Choose whether to match duplicates by entire row or by a specific key column.",
      "Review unique vs. duplicate row counts and export the deduplicated CSV."
    ]
  },
  "csv-missing": {
    "howToUse": [
      "Inspect blank-cell counts and percentages across every column.",
      "Either keep the audit report, drop incomplete rows, or fill empty cells with a fallback value."
    ]
  },
  "csv-split-column": {
    "howToUse": [
      "Select the column you want to split and enter its delimiter character.",
      "Review the newly created numbered columns and export the updated CSV."
    ]
  },
  "csv-merge-columns": {
    "howToUse": [
      "Check the columns to combine, name the new column, and set a separator string.",
      "Copy or download the merged CSV."
    ]
  },
  "csv-sort-filter": {
    "howToUse": [
      "Choose a column and ascending or descending sort direction.",
      "Filter rows using plain text or numeric comparisons such as >80 or <10."
    ]
  },
  "csv-to-json": {
    "howToUse": [
      "Paste CSV rows and choose Array of Objects, 2D Array, or Keyed Dictionary.",
      "Toggle number/boolean parsing or minification before copying JSON."
    ]
  },
  "tsv-to-csv": {
    "howToUse": [
      "Paste tab-separated text from Excel or Google Sheets.",
      "Copy or download standard RFC-quoted comma-separated CSV."
    ]
  },
  "csv-to-tsv": {
    "howToUse": [
      "Paste CSV records into the input panel.",
      "Copy the tab-separated output ready to paste directly into spreadsheets."
    ]
  },
  "csv-delimiter-converter": {
    "howToUse": [
      "Select or auto-detect your input delimiter and pick your target delimiter.",
      "Copy or download the converted file with proper quote escaping."
    ]
  },
  "csv-validator": {
    "howToUse": [
      "Paste or upload a CSV file to check structural integrity.",
      "Review line-by-line ragged rows, duplicate column headers, or unclosed quotes."
    ]
  },
  "csv-formatter": {
    "howToUse": [
      "Paste messy CSV rows and toggle cell trimming or Quote All Cells.",
      "Copy the consistently formatted CSV output."
    ]
  },
  "json-studio": {
    "howToUse": [
      "Paste JSON once to format, explore in a collapsible tree, query with JSONPath, or convert to Schema/TypeScript/YAML."
    ]
  },
  "json-formatter": {
    "howToUse": [
      "Paste valid JSON and choose 2-space, 4-space, tab, or compact formatting.",
      "Copy or download the formatted JSON file."
    ]
  },
  "json-validator": {
    "howToUse": [
      "Paste JSON text to verify syntax compliance.",
      "If invalid, inspect the exact line number, column pointer, and error context."
    ]
  },
  "json-viewer": {
    "howToUse": [
      "Paste nested JSON on the left to inspect objects and arrays as a collapsible interactive tree.",
      "Use Expand and Collapse controls to navigate large payloads."
    ]
  },
  "json-schema": {
    "howToUse": [
      "Paste a sample JSON payload or array of objects.",
      "Adjust the root schema title and copy the generated Draft 2020-12 JSON Schema."
    ]
  },
  "json-diff": {
    "howToUse": [
      "Paste two JSON documents side by side.",
      "Inspect added, removed, and changed JSON paths regardless of object key order."
    ]
  },
  "json-to-csv": {
    "howToUse": [
      "Paste a JSON array of objects (nested fields are automatically flattened with dots).",
      "Choose your delimiter and download the CSV spreadsheet."
    ]
  },
  "yaml-json": {
    "howToUse": [
      "Select YAML -> JSON or JSON -> YAML mode at the top.",
      "Paste your config file and convert cleanly in either direction."
    ]
  },
  "json-minifier": {
    "howToUse": [
      "Paste formatted JSON to strip whitespace and inspect exact byte savings."
    ]
  },
  "json-sort-keys": {
    "howToUse": [
      "Paste JSON and choose ascending (A-Z) or descending (Z-A) recursive key ordering."
    ]
  },
  "json-flatten": {
    "howToUse": [
      "Paste nested JSON and optionally customize the key path separator (default '.')."
    ]
  },
  "json-unflatten": {
    "howToUse": [
      "Paste a flat JSON object with dot-separated keys to rebuild nested objects and arrays."
    ]
  },
  "json-escape": {
    "howToUse": [
      "Paste multi-line text, quotes, or file paths to generate an escaped JSON string literal."
    ]
  },
  "json-unescape": {
    "howToUse": [
      "Paste an escaped JSON string literal to decode newlines, tabs, and escaped characters."
    ]
  },
  "json-path": {
    "howToUse": [
      "Enter a JSONPath expression or click one of the preset chips.",
      "Supports dot keys, array wildcards ([*]), recursive descent (..key), and filter predicates."
    ]
  },
  "json-to-typescript": {
    "howToUse": [
      "Paste a sample JSON object or array.",
      "Customize the root interface name and copy the generated TypeScript definitions."
    ]
  },
  "csv-to-sql": {
    "howToUse": [
      "Set your target SQL table name and dialect (PostgreSQL, MySQL, or SQLite).",
      "Paste CSV rows to generate CREATE TABLE and batched INSERT statements."
    ]
  },
  "json-to-sql": {
    "howToUse": [
      "Paste a JSON array of records and select your SQL dialect.",
      "Copy or download the generated SQL schema and INSERT script."
    ]
  },
  "mock-data-generator": {
    "howToUse": [
      "Choose a schema preset or add/customize columns and data types.",
      "Set the row count and export format (JSON, CSV, SQL INSERT, or TypeScript)."
    ]
  },
  "mock-csv": {
    "howToUse": [
      "Pick a preset or customize schema columns, choose a CSV delimiter, and download synthetic rows for testing."
    ]
  },
  "palette-generator": {
    "howToUse": [
      "Pick a base color or click Randomize to generate a full 50-950 shade scale and six color harmonies.",
      "Click any swatch to copy its HEX code, or export CSS variables and Tailwind config tokens."
    ]
  },
  "gradient-generator": {
    "howToUse": [
      "Choose Linear, Radial, or Conic gradient type and add or adjust color stops.",
      "Copy the generated CSS background rule directly into your stylesheet."
    ]
  },
  "css-shadow": {
    "howToUse": [
      "Adjust X/Y offsets, blur, spread, opacity, and shadow layer count.",
      "Toggle Inset for inner shadows and copy the layered CSS output."
    ]
  },
  "border-radius": {
    "howToUse": [
      "Drag each corner slider independently or sync all corners with Top Left."
    ]
  },
  "text-shadow-generator": {
    "howToUse": [
      "Adjust offset, blur, and layer count to build subtle lift shadows or 3D extruded typography."
    ]
  },
  "glassmorphism-generator": {
    "howToUse": [
      "Tune backdrop blur, translucent tint opacity, and specular border opacity over a gradient backdrop."
    ]
  },
  "neumorphism-generator": {
    "howToUse": [
      "Pick your surface color and Soft UI shape (Flat, Concave, Convex, or Pressed) to compute balanced highlight and shadow tokens."
    ]
  },
  "neo-brutalism-generator": {
    "howToUse": [
      "Adjust thick border stroke width, hard offset shadow distance, and card fill color."
    ]
  },
  "css-button-generator": {
    "howToUse": [
      "Choose Solid, Outline, Soft Tint, or Neo-Brutal variant and adjust padding, radius, and color."
    ]
  },
  "css-blob-generator": {
    "howToUse": [
      "Adjust the four edge curve sliders or click Randomize Organic Blob and copy the CSS."
    ]
  },
  "css-noise-generator": {
    "howToUse": [
      "Tune fractal noise frequency, octaves, and grain opacity to generate an inline SVG data-URI background."
    ]
  },
  "type-scale": {
    "howToUse": [
      "Enter your base font size (default 16px) and pick a modular ratio to generate CSS custom properties."
    ]
  },
  "font-pairing": {
    "howToUse": [
      "Select a curated typography pairing preset and click inside the heading or body specimen to test custom copy."
    ]
  },
  "font-inspector": {
    "howToUse": [
      "Upload any local .ttf, .otf, .woff, or .woff2 font file to inspect its rendering across sizes locally."
    ]
  },
  "spacing-calculator": {
    "howToUse": [
      "Convert pixel values to rem dynamically using your root font size and copy a complete CSS spacing scale."
    ]
  },
  "responsive-font-calculator": {
    "howToUse": [
      "Enter your minimum and maximum font sizes and viewport breakpoints, then scrub the Test Viewport slider to preview clamp()."
    ]
  },
  "aspect-ratio": {
    "howToUse": [
      "Pick a preset ratio or enter width and height pixels to compute simplified ratios and CSS aspect-ratio code."
    ]
  },
  "dpi-calculator": {
    "howToUse": [
      "Enter pixel dimensions and target print DPI to see physical print sizes in inches and centimeters."
    ]
  },
  "svg-tools": {
    "howToUse": [
      "Paste or upload an SVG file and switch between Checker, Light, and Dark backdrops."
    ]
  },
  "svg-optimizer": {
    "howToUse": [
      "Paste raw SVG markup and toggle metadata/comment removal or decimal rounding to shrink file size."
    ]
  },
  "svg-inspector": {
    "howToUse": [
      "Paste SVG markup to check viewBox, dimensions, DOM node counts, and automatic XSS/script sanitization alerts."
    ]
  },
  "social-image-maker": {
    "howToUse": [
      "Choose a target platform preset, customize your gradient or upload a photo, add headline text, and export PNG/JPG/WebP."
    ]
  },
  "social-image-resizer": {
    "howToUse": [
      "Upload any image, select the target platform size preset, toggle Cover or Contain fit, and download the resized file."
    ]
  },
  "instagram-post-image": {
    "howToUse": [
      "Upload a photo or design on a gradient backdrop at exact 1080x1080 square resolution."
    ]
  },
  "instagram-story-image": {
    "howToUse": [
      "Design 1080x1920 Stories or Reels covers while keeping text inside the central dashed safe area."
    ]
  },
  "x-post-image": {
    "howToUse": [
      "Create crisp 1600x900 landscape post graphics that display cleanly in feeds."
    ]
  },
  "x-header-image": {
    "howToUse": [
      "Design a 1500x500 header image while checking the bottom-left circular avatar overlap guide."
    ]
  },
  "linkedin-post-image": {
    "howToUse": [
      "Create 1200x627 LinkedIn feed images or article banners locally in your browser."
    ]
  },
  "linkedin-banner-image": {
    "howToUse": [
      "Compose a 1584x396 LinkedIn profile banner with avatar placement guides visible only in preview."
    ]
  },
  "youtube-thumbnail-image": {
    "howToUse": [
      "Create a 1280x720 HD YouTube thumbnail and avoid placing key text in the bottom-right timestamp box."
    ]
  },
  "youtube-banner-image": {
    "howToUse": [
      "Build a 2560x1440 YouTube channel banner using the central 1546x423 safe-zone rectangle for text and logos."
    ]
  },
  "profile-picture-maker": {
    "howToUse": [
      "Upload a portrait or logo, toggle round mask preview if desired, and export at 800x800 pixels."
    ]
  },
  "social-character-counter": {
    "howToUse": [
      "Write your post once to monitor character limits simultaneously across major social and SEO platforms."
    ]
  },
  "caption-formatter": {
    "howToUse": [
      "Paste a draft caption with hashtags; excess spaces are cleaned and hashtags are neatly separated at the bottom."
    ]
  },
  "line-break-formatter": {
    "howToUse": [
      "Paste multi-paragraph text and copy the formatted version with invisible spacer lines preserved."
    ]
  },
  "hashtag-formatter": {
    "howToUse": [
      "Type topics separated by commas or newlines to convert them into deduplicated #CamelCase hashtags."
    ]
  },
  "thread-splitter": {
    "howToUse": [
      "Select your platform limit (280, 300, or 500 characters) and paste your long-form draft to copy numbered posts."
    ]
  },
  "invoice-generator": {
    "howToUse": [
      "Edit invoice metadata, sender/client details, line items, and tax/discount percentages.",
      "Click Print / Save PDF or Download HTML when finished."
    ]
  },
  "receipt-generator": {
    "howToUse": [
      "Fill in payment method, receipt number, and paid line items, then print or save as PDF."
    ]
  },
  "quote-generator": {
    "howToUse": [
      "Enter project scope line items, validity date, and terms, then print or export the price quote."
    ]
  },
  "bill-generator": {
    "howToUse": [
      "Add itemized charges and customer details to generate a printable bill."
    ]
  },
  "expense-report": {
    "howToUse": [
      "List each expense item with quantity and cost to compute total reimbursement cleanly."
    ]
  },
  "packing-slip": {
    "howToUse": [
      "Enter carrier tracking, shipping addresses, and shipped SKU quantities without displaying prices."
    ]
  },
  "invoice-hours": {
    "howToUse": [
      "Log task descriptions, hours worked, and hourly billing rates to build a timesheet invoice."
    ]
  },
  "purchase-order": {
    "howToUse": [
      "Enter your PO number, supplier details, and ordered items to print a formal Purchase Order."
    ]
  },
  "proforma-invoice": {
    "howToUse": [
      "Prepare a preliminary customs/quote invoice with Incoterms and unit pricing."
    ]
  },
  "credit-note": {
    "howToUse": [
      "Reference the original invoice number and list refunded or adjusted items to issue a credit note."
    ]
  },
  "break-even-calculator": {
    "howToUse": [
      "Enter fixed overhead costs, unit selling price, and unit variable cost to see exact break-even volume."
    ]
  },
  "revenue-calculator": {
    "howToUse": [
      "Enter starting monthly revenue, expected monthly growth rate, churn, and forecast horizon."
    ]
  },
  "commission-calculator": {
    "howToUse": [
      "Enter base pay, closed sales revenue, commission rate %, and any flat bonuses."
    ]
  },
  "roas-calculator": {
    "howToUse": [
      "Enter total ad spend, attributed revenue, and gross profit margin % to compute net profit and break-even ROAS."
    ]
  },
  "conversion-rate": {
    "howToUse": [
      "Enter session count, completed conversions, and average value per conversion."
    ]
  },
  "ctr-calculator": {
    "howToUse": [
      "Enter ad impressions and clicks to inspect Click-Through Rate percentage."
    ]
  },
  "cpm-calculator": {
    "howToUse": [
      "Enter total ad budget and impressions delivered to compute Cost per 1,000 impressions."
    ]
  },
  "cpc-calculator": {
    "howToUse": [
      "Enter ad spend, clicks, and expected conversion rate to estimate CPC and Cost Per Acquisition."
    ]
  },
  "roi-calculator": {
    "howToUse": [
      "Enter initial cost, final returned value, and investment duration in years."
    ]
  },
  "freelance-rate-calculator": {
    "howToUse": [
      "Enter your target take-home income, annual overhead, tax buffer %, and billable hours per year."
    ]
  },
  "password-generator": {
    "howToUse": [
      "Adjust password length and character sets, then copy the generated password or click any batch option."
    ],
    "note": "Generated locally via Web Crypto crypto.getRandomValues(); never transmitted or logged."
  },
  "passphrase-generator": {
    "howToUse": [
      "Pick word count, separator character, and capitalization to create a high-entropy passphrase."
    ]
  },
  "exif-viewer": {
    "howToUse": [
      "Upload a JPEG, PNG, or WebP photo (or load the built-in Sample EXIF JPEG) to inspect embedded camera and GPS fields."
    ]
  },
  "exif-remover": {
    "howToUse": [
      "Upload a photo to automatically strip EXIF, GPS, and XMP metadata segments without re-encoding pixels, then download the clean copy."
    ]
  },
  "jwt-inspect": {
    "howToUse": [
      "Paste any JSON Web Token to inspect its header, claims, and expiration time.",
      "Optionally enter an HMAC secret to verify HS256/384/512 signatures locally."
    ]
  },
  "random-hex": {
    "howToUse": [
      "Select byte length, casing, and delimiter to generate cryptographically secure hexadecimal strings."
    ]
  },
  "random-base64": {
    "howToUse": [
      "Choose your byte entropy size and encoding (Base64URL, Base64, or Hex) for API secrets and keys."
    ]
  },
  "pin-generator": {
    "howToUse": [
      "Pick 4 to 12 digits and optionally exclude repeating or sequential patterns."
    ]
  },
  "file-inspector": {
    "howToUse": [
      "Select any local file (or Load Sample) to inspect magic-byte identity, SHA-256 checksum, and a 256-byte hex/ASCII dump."
    ]
  },
  "zip-tool": {
    "howToUse": [
      "Open a .zip file to list archived items, preview text contents, or extract individual files directly."
    ]
  },
  "zip-create": {
    "howToUse": [
      "Add multiple files or folders, customize the archive filename, and download a compressed .zip archive."
    ]
  },
  "file-type-detector": {
    "howToUse": [
      "Choose a file to inspect its binary magic signature and check whether the filename extension matches."
    ]
  },
  "file-size-analyzer": {
    "howToUse": [
      "Select files or a folder to sort items from largest to smallest with storage percentage bars."
    ]
  },
  "batch-rename": {
    "howToUse": [
      "Add files, configure Find/Replace, prefix, suffix, or numbering rules, and download all renamed files as a .zip bundle."
    ]
  },
  "duplicate-files": {
    "howToUse": [
      "Select multiple files or folders to detect byte-identical copies by SHA-256 digest and measure reclaimable space."
    ]
  },
  "file-compare": {
    "howToUse": [
      "Select File A and File B to compare sizes, SHA-256 digests, and locate the exact byte offset where files diverge."
    ]
  },
  "folder-inspector": {
    "howToUse": [
      "Select a folder or multiple files to group counts and byte totals by file category."
    ]
  },
  "zip-browser": {
    "howToUse": [
      "Open any .zip archive, filter paths by keyword, check compression savings, and preview contents."
    ]
  },
  "encrypt-file": {
    "howToUse": [
      "Select any file, enter a strong passphrase, and download an encrypted .enc archive locked with AES-256-GCM."
    ],
    "note": "Keep your passphrase safe—encryption happens 100% locally and cannot be recovered if lost."
  },
  "decrypt-file": {
    "howToUse": [
      "Select a .enc file created by Encrypt File and enter your passphrase to restore the original file."
    ]
  },
  "regex-tester": { "howToUse": ["Enter a JavaScript regex pattern, toggle flags (g/i/m/s), and test live against sample text or replacements."] },
  "regex-library": { "howToUse": ["Filter or click any curated regex pattern card to load and test it immediately."] },
  "regex-escape": { "howToUse": ["Paste any literal string to escape regex metacharacters cleanly."] },
  "regex-splitter": { "howToUse": ["Enter a separator pattern and paste text to split it into indexed tokens."] },
  "regex-match-extractor": { "howToUse": ["Enter a pattern and extract all matching substrings line by line."] },
  "diff-checker": { "howToUse": ["Paste original code on the left and revised code on the right to highlight additions and removals."] },
  "jwt-decoder": { "howToUse": ["Paste any JWT to decode header/claims and optionally enter an HMAC secret to verify signature validity."] },
  "base64": { "howToUse": ["Enter UTF-8 text or upload a file to generate standard Base64, URL-safe Base64, or a Data URL."] },
  "base64-decode": { "howToUse": ["Paste standard or Base64URL text to decode UTF-8 output."] },
  "url-encoder": { "howToUse": ["Paste a URL or parameter value to percent-encode special characters safely."] },
  "url-decoder": { "howToUse": ["Paste a percent-encoded string or URL to decode readable text."] },
  "html-entities": { "howToUse": ["Paste raw HTML or symbols to escape them into HTML character entities."] },
  "html-decode": { "howToUse": ["Paste HTML entity strings to convert them back into plain characters."] },
  "hash-generator": { "howToUse": ["Type input text and optional HMAC key to calculate SHA-1, SHA-256, SHA-384, and SHA-512 hashes."] },
  "uuid-generator": { "howToUse": ["Select UUID v4 or time-ordered UUID v7 and generate batches up to 50 IDs."] },
  "nanoid-generator": { "howToUse": ["Customize length and character alphabet to generate compact URL-safe Nano IDs."] },
  "timestamp-converter": { "howToUse": ["Enter Unix epoch seconds/milliseconds or an ISO string to convert across formats."] },
  "sql-formatter": { "howToUse": ["Paste raw SQL queries to indent clauses cleanly."] },
  "sql-minifier": { "howToUse": ["Paste multi-line SQL queries to remove comments and collapse onto a single line."] },
  "yaml-formatter": { "howToUse": ["Paste YAML config to validate and convert to JSON or back to normalized YAML."] },
  "xml-formatter": { "howToUse": ["Paste raw or compact XML to pretty-print nested tags cleanly."] },
  "xml-validator": { "howToUse": ["Paste XML markup to verify well-formed syntax and count parsed nodes."] },
  "cron-helper": { "howToUse": ["Pick a preset or enter a 5-field cron expression to inspect its schedule description and next 6 run times."] },
  "http-status": { "howToUse": ["Search HTTP status codes or keywords to inspect response meanings."] },
  "mime-lookup": { "howToUse": ["Filter by file extension or media type to look up standard MIME headers."] },
  "user-agent": { "howToUse": ["Inspect your current browser User-Agent or paste any UA string to detect OS, browser, and device."] },
  "browser-info": { "howToUse": ["Review live viewport dimensions, DPR, locale, timezone, CPU cores, and Web API support."] },
  "keyboard-tester": { "howToUse": ["Click the focus box and press any key to view event.key, event.code, and active modifiers."] },
  "hex-encoder": { "howToUse": ["Type text to inspect its UTF-8 hexadecimal byte encoding."] },
  "hex-decoder": { "howToUse": ["Paste space-separated hex bytes to decode back to UTF-8 text."] },
  "binary-converter": { "howToUse": ["Switch between Encode and Decode to translate text and 8-bit binary bytes."] },
  "octal-converter": { "howToUse": ["Encode UTF-8 text to octal byte triplets or decode octal back to text."] },
  "unicode-converter": { "howToUse": ["Encode characters into JavaScript \\uXXXX escapes or decode escaped sequences."] },
  "code-point-converter": { "howToUse": ["Convert characters into U+XXXX code points and back."] },
  "base32-encoder": { "howToUse": ["Encode or decode RFC 4648 Base32 strings."] },
  "rot13": { "howToUse": ["Paste text to encode or decode using the symmetric ROT13 rotation cipher."] },
  "morse-code": { "howToUse": ["Encode text to Morse dots/dashes or switch to Decode to read Morse back."] },
  "unicode-inspector": { "howToUse": ["Paste any text or emoji to inspect individual Unicode code points and UTF-8 byte lengths."] },
  "url-parser": { "howToUse": ["Paste any full URL to inspect its protocol, host, path, hash, and decoded query parameters."] },
  "url-cleaner": { "howToUse": ["Paste links containing utm_*, fbclid, gclid, or tracking parameters to copy the clean URL."] },
  "utm-cleaner": { "howToUse": ["Strip utm_* campaign tags cleanly while preserving functional query parameters."] },
  "query-string-builder": { "howToUse": ["Add or edit query key/value rows to build a properly encoded URL."] },
  "query-string-parser": { "howToUse": ["Paste a URL to inspect every decoded query parameter key and value."] },
  "utm-builder": { "howToUse": ["Enter base URL and utm_source, utm_medium, and utm_campaign tags to copy your tracking link."] },
  "http-client": { "howToUse": ["Select HTTP method, URL, headers, and body, then click Send Request (subject to target CORS)."] },
  "curl-converter": { "howToUse": ["Paste a cURL command and pick your target language (fetch, Axios, Python, Go, PHP, or HTTPie)."] },
  "curl-generator": { "howToUse": ["Configure HTTP method, endpoint, headers, and body to copy a cURL command."] },
  "fetch-generator": { "howToUse": ["Configure request parameters to generate async JavaScript fetch() code."] },
  "axios-generator": { "howToUse": ["Configure request parameters to generate Axios boilerplate."] },
  "httpie-generator": { "howToUse": ["Configure request parameters to copy an HTTPie CLI command."] },
  "http-headers-reference": { "howToUse": ["Search HTTP headers by name or purpose to inspect request/response behavior."] },
  "git-commands": { "howToUse": ["Filter practical Git branch, staging, and undo recipes."] },
  "ascii-table": { "howToUse": ["Browse or filter printable ASCII characters alongside decimal, hex, and binary codes."] },
  "gitignore-generator": { "howToUse": ["Check languages, frameworks, and editors to combine into a ready .gitignore file."] },
  "conventional-commit": { "howToUse": ["Select commit type, optional scope, and subject to copy a valid Conventional Commit message."] },
  "git-branch-name": { "howToUse": ["Enter prefix, optional ticket ID, and description to format a clean kebab-case branch name."] },
  "semver-calculator": { "howToUse": ["Enter a Semantic Version and npm range (^ or ~) to inspect bumps and version range matching."] },
  "semver-parser": { "howToUse": ["Paste a SemVer string to break out major, minor, patch, pre-release, and build metadata."] },
  "github-url-parser": { "howToUse": ["Paste any GitHub repo or file URL to extract owner, branch, raw file URL, clone link, and ZIP link."] },
  "sql-insert-generator": { "howToUse": ["Pick SQL dialect and table name, then paste CSV rows to generate CREATE TABLE and INSERT INTO queries."] },
  "sql-in-clause": { "howToUse": ["Paste IDs or strings line by line to generate a clean, deduplicated SQL IN (...) clause."] },
  "mock-json": { "howToUse": ["Choose a preset or customize columns and row count to generate realistic mock JSON arrays."] },
  "html-formatter": { "howToUse": ["Paste compact HTML markup to indent tags cleanly."] },
  "html-minifier": { "howToUse": ["Paste HTML to strip comments and shrink inter-tag whitespace."] },
  "css-formatter": { "howToUse": ["Paste minified CSS rules to format declarations clearly."] },
  "css-minifier": { "howToUse": ["Paste CSS stylesheets to remove comments and compress whitespace."] },
  "html-playground": { "howToUse": ["Edit HTML, CSS, and JavaScript to preview live inside a sandboxed iframe."] },
  "css-playground": { "howToUse": ["Write CSS rules against HTML markup in a live sandboxed iframe."] },
  "javascript-playground": { "howToUse": ["Write JavaScript snippets and click Run Code to inspect captured console logs cleanly."] },
  "jwt-generator": { "howToUse": ["Select HS256/HS384/HS512, edit JSON payload claims and secret, and copy your signed JWT."] },
  "cidr-splitter": { "howToUse": ["Enter an IPv4 CIDR block and a target subnet mask prefix to list split subnets and usable hosts."] },
  "ip-range-to-cidr": { "howToUse": ["Enter a start and end IPv4 address to compute the minimal covering CIDR blocks."] },
  "ipv6-calculator": { "howToUse": ["Paste any IPv6 address to expand :: compression or convert to canonical RFC 5952 compressed notation."] },
  "ip-converter": { "howToUse": ["Enter an IPv4 address to convert it into 32-bit integer, hex, binary, and IPv4-mapped IPv6."] },
  "chmod-calculator": { "howToUse": ["Toggle owner, group, and public permission bits to compute octal chmod modes and symbolic strings."] },
  "code-to-image": { "howToUse": ["Paste code, choose gradient theme and filename title, and download a styled PNG card."] },
  "unix-timestamp": { "howToUse": ["Inspect current Unix epoch seconds and convert between epoch timestamps and ISO/local dates."] },
  "camel-case": { "howToUse": ["Paste words or identifiers to convert cleanly into camelCase."] },
  "pascal-case": { "howToUse": ["Paste words or identifiers to convert cleanly into PascalCase."] },
  "snake-case": { "howToUse": ["Paste words or identifiers to convert cleanly into lowercase snake_case."] },
  "kebab-case": { "howToUse": ["Paste words or identifiers to convert cleanly into kebab-case."] },
  "slug-generator": { "howToUse": ["Paste article titles to generate clean lowercase URL slugs."] },
  "whitespace-visualizer": { "howToUse": ["Paste text to inspect tabs, spaces, line breaks, NBSP, and invisible zero-width characters."] },
  "constant-case": { "howToUse": ["Paste identifiers to format cleanly as UPPERCASE CONSTANT_CASE."] },
  "dot-case": { "howToUse": ["Paste phrases or identifiers to convert into dot.case property notation."] },
  "path-case": { "howToUse": ["Paste words to format as lowercase slash-separated path/case."] },
  "lowercase": { "howToUse": ["Paste text to convert all letters into lowercase."] },
  "uppercase": { "howToUse": ["Paste text to convert all letters into UPPERCASE."] },
  "title-case": { "howToUse": ["Paste headlines or labels to format in Title Case."] },
  "sentence-case": { "howToUse": ["Paste text to normalize capitalization to Sentence case."] },
  "color-tools": { "howToUse": ["Pick foreground and background colors to inspect HEX, RGB, HSL, and WCAG contrast scores."] },
  "contrast-checker": { "howToUse": ["Select foreground and background colors to check WCAG 2 AA and AAA contrast compliance."] },
  "clamp-generator": { "howToUse": ["Set min/max font sizes and viewport widths to compute fluid CSS clamp() values."] },
  "hex-viewer": { "howToUse": ["Choose any file to inspect its first 256 bytes in hex and ASCII alongside SHA-256 and magic signature."] },
  "px-to-rem": { "howToUse": ["Enter root font size (default 16px) and pixel value to calculate rem/em."] },
  "viewport-calculator": { "howToUse": ["Enter viewport width and pixel size to compute responsive CSS vw units."] },
  "grid-calculator": { "howToUse": ["Enter a grid step (default 8px) and pixel size to snap cleanly to grid increments."] },
  "golden-ratio": { "howToUse": ["Enter a total dimension to compute golden-ratio (1.618) major and minor segments."] },
  "number-base-converter": { "howToUse": ["Enter arbitrarily large integers and select base 2–36 to convert across Binary, Octal, Decimal, Hex, and Base 36."] },
  "random-string": { "howToUse": ["Adjust length and character sets to generate random strings via browser CSPRNG."] },
  "secret-generator": { "howToUse": ["Select byte entropy and Base64URL/Base64/Hex encoding for high-entropy secrets."] },
  "file-hash": { "howToUse": ["Select a file and optionally paste an expected SHA-256 checksum to verify integrity locally."] },
  "totp-generator": { "howToUse": ["Enter a Base32 secret or otpauth:// URI to view live 6-digit TOTP codes and countdown."] },
  "key-pair-generator": { "howToUse": ["Choose Ed25519, ECDSA P-256, or RSA to generate SPKI/PKCS#8 PEM and JWK keys in browser."] },
  "ssh-key-generator": { "howToUse": ["Generate Ed25519 or RSA PEM public/private key pairs locally using Web Crypto."] },
  "rsa-key-generator": { "howToUse": ["Choose 2048-bit or 4096-bit RSA to generate PEM public/private keys and JWK."] },
  "og-image-maker": { "howToUse": ["Customize background gradient, optional photo, and headline text to download a 1200x630 Open Graph PNG."] },
  "scientific-calculator-pro": { "howToUse": ["Type expressions or click keypad buttons with DEG/RAD toggle, physical constants, memory registers, and base readouts."] },
  "scientific-calculator": { "howToUse": ["Enter expressions or use keypad functions for trig, logarithms, factorials, combinations, and clickable history."] },
  "unit-converter": { "howToUse": ["Pick a physical category, enter a value, and compare instant conversions across all units simultaneously."] },
  "bytes-converter": { "howToUse": ["Enter any storage size to compare bits, bytes, decimal SI (KB–PB), and binary IEC (KiB–PiB) units."] },
  "percentage-change": { "howToUse": ["Enter old and new values to compute percentage change, absolute delta, and growth multiplier."] },
  "ratio-calculator": { "howToUse": ["Input A and B to simplify ratios to lowest integers, inspect percentage shares, or scale to a target width."] },
  "proportion-calculator": { "howToUse": ["Enter three values in A/B = C/D and clear one field to solve the unknown term with steps."] },
  "average-calculator": { "howToUse": ["Paste comma- or newline-separated numbers to get mean, median, mode, range, and standard deviation."] },
  "weighted-average": { "howToUse": ["Add rows with numeric values and weights to compute the weighted mean and compare with the unweighted average."] },
  "prime-checker": { "howToUse": ["Enter an integer up to 10^12 to test primality, inspect its prime factorization, and find adjacent primes."] },
  "gcd-lcm": { "howToUse": ["List integers separated by commas or spaces to find their GCD, LCM, and coprime status using BigInt math."] },
  "factorial-calculator": { "howToUse": ["Enter a whole number up to 1500 to inspect exact BigInt n!, scientific notation, digit count, and trailing zeros."] },
  "modulo-calculator": { "howToUse": ["Provide dividend and divisor to compute Euclidean non-negative remainder, quotient, and verification identity."] },
  "quadratic-solver": { "howToUse": ["Enter coefficients a, b, and c to solve ax^2 + bx + c = 0 for real or complex roots and parabola vertex."] },
  "compound-interest": { "howToUse": ["Enter principal, monthly contribution, rate, duration, and compounding frequency to see future value and yearly growth."] },
  "simple-interest": { "howToUse": ["Set principal, annual rate, and years to compute I = Prt total maturity and monthly interest earned."] },
  "cagr-calculator": { "howToUse": ["Input starting value, ending value, and years to compute compound annual growth rate and value multiple."] },
  "loan-calculator": { "howToUse": ["Enter loan principal, APR, and term in months to inspect monthly payment and annual amortization."] },
  "emi-calculator": { "howToUse": ["Provide loan amount, interest rate, and tenure to calculate monthly EMI and yearly balance repayment."] },
  "mortgage-calculator": { "howToUse": ["Enter home price, down payment, rate, term, and taxes/insurance to view P&I payment and annual amortization."] },
  "sip-calculator": { "howToUse": ["Enter monthly investment, expected return, and years to estimate total invested capital and SIP gains."] },
  "savings-goal": { "howToUse": ["Specify your savings goal, current balance, monthly deposit, and APY to estimate how long it will take."] },
  "rule-of-72": { "howToUse": ["Enter annual return or inflation rate to compare Rule of 72 approximation against exact doubling time."] },
  "unit-price": { "howToUse": ["Add multiple product options with price and quantity to automatically highlight the best value per unit."] },
  "vat-calculator": { "howToUse": ["Choose Add VAT or Remove VAT to compute net price, tax amount, and gross total cleanly."] },
  "tip-calculator": { "howToUse": ["Enter bill subtotal, tip percent, and headcount to split total and tip evenly."] },
  "split-bill": { "howToUse": ["Include tax, tip, and party size to calculate exact and rounded-up per-person shares."] },
  "salary-calculator": { "howToUse": ["Enter pay rate and select hourly, weekly, monthly, or annual basis to convert across all pay periods."] },
  "calorie-calculator": { "howToUse": ["Provide sex, age, weight, height, and activity level for Mifflin-St Jeor BMR and daily calorie targets."] },
  "fuel-cost-calculator": { "howToUse": ["Enter trip distance, consumption in L/100km, fuel price, and passengers to estimate fuel budget."] },
  "electricity-cost-calculator": { "howToUse": ["Enter wattage, daily hours, and kWh rate to calculate daily, period, and annual energy costs."] },
  "pace-calculator": { "howToUse": ["Enter distance and run time to get min/km, min/mile, speed, and marathon finish projections."] },
  "time-calculator": { "howToUse": ["Enter hours, minutes, and seconds for A and B and choose add or subtract."] },
  "duration-calculator": { "howToUse": ["Write duration sums like 1h 45m + 2:15:30 - 20m to get HH:MM:SS and ISO 8601 duration."] },
  "date-difference": { "howToUse": ["Pick start and end dates to get exact years, months, days, total days, weeks, and hours."] },
  "working-days": { "howToUse": ["Select date range, weekend policy, and comma-separated holidays to count net working business days."] },
  "add-days": { "howToUse": ["Pick a base date and add or subtract years, months, and days with ISO week lookup."] },
  "timezone-converter": { "howToUse": ["Choose a source date/time and IANA timezone to convert accurately across target global zones."] },
  "world-clock": { "howToUse": ["View live synchronized clocks across major international hubs with a 12h/24h toggle."] },
  "week-number": { "howToUse": ["Select any date to inspect ISO week number, day of year, days left, and quarter."] },
  "iso-8601-formatter": { "howToUse": ["Paste an ISO string, date, or Unix epoch (seconds or ms) to convert across standard timestamp formats."] },
  "relative-time": { "howToUse": ["Choose a past or future timestamp to view live relative wording and delta breakdown."] },
  "countdown-timer": { "howToUse": ["Set a target date/time or quick preset to watch live ticking days, hours, minutes, and seconds."] },
  "age-calculator": { "howToUse": ["Enter date of birth to compute exact chronological age, birth weekday, and days until next birthday."] },
  "qr-generator": { "howToUse": ["Type any URL or text, customize colors, and export your offline QR code as SVG or PNG."] },
  "wifi-qr": { "howToUse": ["Enter network SSID, encryption, and password to generate a scannable WiFi join QR code."] },
  "vcard-qr": { "howToUse": ["Fill in contact fields to build and download a scannable vCard 3.0 QR code."] },
  "qr-scanner": { "howToUse": ["Upload an image containing a QR or barcode—or click Scan Sample QR—to decode locally in browser."] },
  "barcode-generator": { "howToUse": ["Choose Code 128, EAN-13, EAN-8, UPC-A, or Code 39 and download scalable SVG or PNG barcodes."] },
  "ean-barcode": { "howToUse": ["Enter 12 or 7 digits to generate EAN-13 or EAN-8 barcodes with automatic check digit."] },
  "upc-barcode": { "howToUse": ["Enter 11 digits to generate standard UPC-A retail barcodes with automatic check digit."] },
  "stopwatch": { "howToUse": ["Click Start to measure elapsed milliseconds and capture unlimited Lap splits."] },
  "timer": { "howToUse": ["Enter hours, minutes, and seconds or pick a preset; plays a Web Audio chime at zero."] },
  "tone-generator": { "howToUse": ["Adjust frequency (Hz), waveform, and volume or click musical presets to play clean Web Audio tones."] },
  "noise-generator": { "howToUse": ["Select White, Pink, or Brown noise spectrum and adjust volume for ambient sound masking."] },
  "metronome": { "howToUse": ["Set BPM (30-260) or Tap Tempo, choose time signature, and start accented audio-visual clicks."] },
  "resolution-calculator": { "howToUse": ["Enter pixel dimensions and screen diagonal inches to inspect megapixels, aspect ratio, and PPI."] },
  "random-number": { "howToUse": ["Choose minimum, maximum, quantity, and uniqueness to generate cryptographically random numbers."] },
  "random-color": { "howToUse": ["Generate color palettes with HEX, RGB, and HSL readouts, lock favorites, and click to copy."] },
  "random-name": { "howToUse": ["Pick a batch count to generate realistic random placeholder or character names."] },
  "random-picker": { "howToUse": ["Enter candidates one per line to draw fair winners or Fisher-Yates shuffle the entire list."] },
  "dice-roller": { "howToUse": ["Select dice quantity and modifier, then click d4–d100 or Flip Coin for cryptographic rolls."] },
  "roman-numerals": { "howToUse": ["Type either an integer (1-3999) or Roman numeral string for live bidirectional validation and conversion."] },
  "number-to-words": { "howToUse": ["Enter large numbers or decimals to spell them in Western and Indian numbering scales."] },
  "amount-in-words": { "howToUse": ["Enter a monetary value and choose USD, INR, EUR, or GBP for cheque-style words."] },
  "audio-inspector": { "howToUse": ["Upload an audio file or load the built-in sample to inspect sample rate, channels, duration, dBFS levels, and waveform."] },
  "audio-waveform": { "howToUse": ["Choose mirror or bar style and custom foreground/background colors, then download the waveform PNG."] },
  "audio-spectrogram": { "howToUse": ["Inspect frequency energy across time using Warm Amber or Thermal palettes and locate dominant peak Hz."] },
  "audio-trimmer": { "howToUse": ["Set start/end timestamps and optional fade-in/fade-out seconds to cut and export uncompressed WAV audio."] },
  "extract-audio": { "howToUse": ["Select a video file to decode its soundtrack locally, trim or fade if desired, and export as WAV."] },
  "audio-volume": { "howToUse": ["Adjust gain from -24 dB to +24 dB with optional soft-clip limiting and download the normalized WAV."] },
  "audio-fade": { "howToUse": ["Enter fade-in and fade-out durations and select S-curve, linear, or exponential envelope shaping."] },
  "reverse-audio": { "howToUse": ["Preview your audio track backward instantly and download the reversed PCM WAV file."] },
  "normalize-audio": { "howToUse": ["Select a target peak ceiling (-0.1 to -6.0 dBFS) and optional DC-offset removal before exporting WAV."] },
  "audio-speed": { "howToUse": ["Drag the playback speed slider (0.4x to 2.5x) for tape-style speed and pitch change, then download WAV."] },
  "audio-tempo": { "howToUse": ["Adjust tempo multiplier (0.5x to 2.0x) using overlap-add processing to change speed while keeping vocal pitch."] },
  "audio-pitch": { "howToUse": ["Shift pitch from -12 to +12 semitones while preserving original audio length cleanly."] },
  "remove-silence": { "howToUse": ["Tune the dB silence threshold and pause mode to strip dead air and trim ends automatically."] },
  "stereo-to-mono": { "howToUse": ["Downmix stereo to mono, isolate left or right channels, swap sides, or duplicate mono to dual stereo."] },
  "audio-converter": { "howToUse": ["Choose 16-bit PCM, 24-bit PCM, or 32-bit Float along with target sample rate to export WAV."] },
  "audio-joiner": { "howToUse": ["Add multiple clips, reorder them, choose a silence gap or crossfade duration, and download merged WAV."] },
  "frequency-sweep": { "howToUse": ["Set start/end frequencies, duration, and logarithmic or linear sweep curve; play live or export WAV."] },
  "binaural-beats": { "howToUse": ["Pick a Delta/Theta/Alpha/Beta/Gamma preset or custom Hz beat offset for stereo headphones or WAV export."] },
  "dtmf-generator": { "howToUse": ["Click keys or type digits into the dial box to play and export standard dual-tone phone sequences."] },
  "voice-recorder": { "howToUse": ["Allow microphone access, click Start Recording to watch the live meter, and export WebM or WAV."] },
  "webcam-recorder": { "howToUse": ["Allow camera and microphone permissions to capture and download a WebM clip directly in browser."] },
  "screen-recorder": { "howToUse": ["Click Start Recording and pick a window, tab, or screen to record locally without uploading."] },
  "video-inspector": { "howToUse": ["Load any video or generate the sample clip to inspect resolution, aspect ratio, duration, and preview frames."] },
  "video-frames": { "howToUse": ["Grab a PNG frame at any second or extract evenly spaced frames across the whole clip."] },
  "video-thumbnails": { "howToUse": ["Pick grid columns and rows to render a timestamped PNG contact sheet for your video."] },
  "video-to-gif": { "howToUse": ["Select start/end times, FPS, and width to encode an animated looping GIF from your clip."] },
  "gif-maker-media": { "howToUse": ["Upload image frames (or load sample frames), set delay and width, and build a GIF89a animation."] },
  "video-trim": { "howToUse": ["Set start and end timestamps and click Process & Export Video to cut a WebM clip locally."] },
  "video-crop": { "howToUse": ["Pick 1:1, 9:16, 4:5, or 16:9 crop framing and click Process & Export Video."] },
  "video-compress": { "howToUse": ["Choose a lower bitrate and scale percentage to reduce video file size client-side."] },
  "video-resize": { "howToUse": ["Enter target pixel width while preserving aspect ratio and export a scaled WebM video."] },
  "mute-video": { "howToUse": ["Load a video and re-encode its visual stream cleanly with audio tracks removed."] },
  "video-rotate": { "howToUse": ["Select 90/180/270-degree rotation or horizontal/vertical flip and export the corrected clip."] },
  "video-speed": { "howToUse": ["Pick 0.5x slow motion or 1.5x/2x fast playback speed and click Process & Export Video."] },
  "video-converter": { "howToUse": ["Choose WebM (VP9) or browser-supported MP4 output and transcode client-side."] },
  "photo-editor": { "howToUse": ["Adjust brightness, contrast, saturation, rotation, or overlay label and export PNG/JPG/WebP."] },
  "screenshot-studio": { "howToUse": ["Pick a backdrop gradient, padding, corner radius, and optional macOS chrome to frame screenshots."] },
  "image-viewer": { "howToUse": ["Upload one or more images to cycle through them and zoom cleanly up to 300%."] },
  "image-compare": { "howToUse": ["Upload Before/After images and drag the split wipe slider or switch to pixel difference view."] },
  "image-redact": { "howToUse": ["Click and drag boxes over sensitive details to pixelate, blackout, or blur before exporting."] },
  "image-pixelate": { "howToUse": ["Drag rectangles over plates, faces, or confidential areas to mosaic-pixelate cleanly."] },
  "image-watermark": { "howToUse": ["Customize copyright text, opacity, color, and tiled or corner placement before saving."] },
  "meme-generator": { "howToUse": ["Edit uppercase top and bottom text and font size to generate outlined classic memes."] },
  "add-caption": { "howToUse": ["Add a top or bottom white caption bar below or above your photo cleanly."] },
  "add-text-to-image": { "howToUse": ["Set custom text, font size, vertical offset, and color to stamp typography onto any image."] },
  "image-to-ascii": { "howToUse": ["Choose Classic ASCII, Unicode Blocks, or Colored HTML and adjust character width to copy art."] },
  "image-compress": { "howToUse": ["Adjust target quality and format to compress single or batch images cleanly offline."] },
  "image-convert": { "howToUse": ["Upload one or multiple images and select WebP, JPEG, PNG, or AVIF for instant conversion."] },
  "image-resize": { "howToUse": ["Specify target pixel width or height (0 keeps aspect ratio) and export resized images."] },
  "image-optimizer": { "howToUse": ["Convert photos to balanced WebP with byte-savings comparison and single/ZIP download."] },
  "batch-resize": { "howToUse": ["Upload multiple images, enter target width, and download the entire batch as a ZIP."] },
  "batch-convert": { "howToUse": ["Upload mixed-format files, choose WebP/JPG/PNG, and save every converted file in one ZIP."] },
  "batch-compress": { "howToUse": ["Tune quality once to compress dozens of photos together and export a ZIP bundle."] },
  "batch-images": { "howToUse": ["Combine resizing, format conversion, and compression across all uploaded images in one ZIP."] },
  "jpg-to-png": { "howToUse": ["Upload JPEG photos to save lossless PNG copies singly or in a ZIP archive."] },
  "png-to-jpg": { "howToUse": ["Convert PNG files into compact JPEG images with white transparency backing."] },
  "jpg-to-webp": { "howToUse": ["Convert JPEG images to smaller WebP files while tuning visual quality."] },
  "png-to-webp": { "howToUse": ["Convert transparent or lossless PNG graphics directly into WebP."] },
  "webp-to-jpg": { "howToUse": ["Convert WebP images into universal JPEG format for email and legacy tools."] },
  "webp-to-png": { "howToUse": ["Save WebP files as standard lossless PNGs preserving alpha transparency."] },
  "avif-to-jpg": { "howToUse": ["Decode AVIF photos in browser and save compatible JPEG versions cleanly."] },
  "avif-to-png": { "howToUse": ["Convert AVIF images to lossless PNG images privately on your device."] },
  "bmp-to-png": { "howToUse": ["Convert large BMP bitmaps into compressed lossless PNG files."] },
  "gif-to-png": { "howToUse": ["Convert static GIF images to crisp PNGs singly or in batch."] },
  "image-dimensions": { "howToUse": ["Inspect exact width, height, simplified aspect ratio, megapixels, and 300/150 DPI print size."] },
  "image-to-base64": { "howToUse": ["Upload any image to copy its Base64 Data URI, <img> HTML tag, or CSS background rule."] },
  "image-filters": { "howToUse": ["Click Film Noir, Warm Sunset, Matte Fade, Grayscale, Sepia, or Invert presets and tune intensity."] },
  "image-effects": { "howToUse": ["Pick any of the 22 pixel effects including Duotone, Halftone, Sketch, Emboss, Edges, and Solarize."] },
  "grayscale-image": { "howToUse": ["Upload a color photo to convert it to luminance-weighted monochrome PNG."] },
  "sepia-filter": { "howToUse": ["Apply warm antique sepia toning and download the stylized PNG."] },
  "invert-image": { "howToUse": ["Invert RGB channels cleanly to inspect photographic negatives or dark diagrams."] },
  "duotone-generator": { "howToUse": ["Pick custom primary highlight and shadow colors to map photo tones cleanly."] },
  "posterize-image": { "howToUse": ["Drag the intensity slider to reduce gradients into crisp posterized color bands."] },
  "threshold-image": { "howToUse": ["Slide the cutoff threshold to separate paper background from dark foreground lines."] },
  "emboss-image": { "howToUse": ["Apply a 3x3 directional emboss convolution filter for raised texture art."] },
  "edge-detection": { "howToUse": ["Detect crisp luminance contours across any image via the Sobel edge operator."] },
  "photo-to-sketch": { "howToUse": ["Convert portraits and landscapes into clean graphite pencil sketch lines."] },
  "halftone-generator": { "howToUse": ["Adjust dot cell size and ink color to render comic halftone dot screens."] },
  "pixel-art-maker": { "howToUse": ["Increase block scale with the slider to turn any image into retro pixel art."] },
  "colorize-image": { "howToUse": ["Pick a tint color and adjust blend intensity cleanly over your photo."] },
  "vignette-effect": { "howToUse": ["Control edge darkening strength to draw viewer focus inward cleanly."] },
  "film-grain": { "howToUse": ["Add organic analog grain texture over clean digital photos or gradients."] },
  "blur-image": { "howToUse": ["Apply smooth blur intensity for hero backdrops or privacy masking."] },
  "sharpen-image": { "howToUse": ["Increase detail crispness with an unsharp convolution kernel."] },
  "gamma-correction": { "howToUse": ["Slide gamma to brighten shadows or deepen midtones without harsh clipping."] },
  "hue-shift": { "howToUse": ["Rotate all image hues continuously 0 to 360 degrees around the color wheel."] },
  "solarize-image": { "howToUse": ["Adjust cutoff luminance to produce darkroom Sabattier tonal inversion."] },
  "image-color-blindness": { "howToUse": ["Upload UI screenshots or charts to inspect Protanopia, Deuteranopia, Tritanopia, and Achromatopsia."] },
  "color-blindness-simulator": { "howToUse": ["Test palette legibility side-by-side under four color vision deficiency simulations."] },
  "color-extractor": { "howToUse": ["Pick 5-12 palette colors to extract dominant HEX swatches and CSS variables."] },
  "image-palette": { "howToUse": ["Upload a reference photo to copy ready-to-paste CSS :root color tokens."] },
  "image-crop": { "howToUse": ["Select 1:1, 4:5, 16:9, 9:16, or 4:3 crop ratio and export a crisp PNG."] },
  "image-rotate": { "howToUse": ["Rotate images 90, 180, or 270 degrees client-side without losing clarity."] },
  "image-transform": { "howToUse": ["Upload one or more photos, apply uniform crop, rotation, and flip, and export PNG or ZIP."] },
  "image-flip": { "howToUse": ["Flip selfies, logos, or diagrams horizontally or vertically in one click."] },
  "batch-rotate": { "howToUse": ["Select multiple photos to rotate or flip simultaneously and download a single ZIP."] },
  "batch-crop": { "howToUse": ["Upload many photos to center-crop every image to a target ratio inside one ZIP."] },
  "image-split": { "howToUse": ["Set grid rows and columns to slice any image into carousel tiles and download a ZIP."] },
  "image-combine": { "howToUse": ["Upload multiple images and stack vertically or place horizontally with custom gap."] },
  "screenshot-stitch-vertical": { "howToUse": ["Upload consecutive screenshots to combine them into one continuous vertical PNG."] },
  "screenshot-stitch-horizontal": { "howToUse": ["Join screenshots left-to-right at uniform height for crisp side-by-side comparisons."] },
  "contact-sheet": { "howToUse": ["Upload photos and pick column count to generate a captioned contact sheet PNG."] },
  "image-border": { "howToUse": ["Set border thickness in pixels and frame color around any photograph."] },
  "rounded-corners": { "howToUse": ["Choose corner pixel radius and export a clean transparent-corner PNG."] },
  "circle-crop": { "howToUse": ["Center-crop square avatars cleanly inside a circular mask with transparent corners."] },
  "browser-mockup": { "howToUse": ["Frame web app screenshots inside a clean browser bar with custom URL and backdrop."] },
  "macos-window-frame": { "howToUse": ["Put desktop screenshots into a macOS window titlebar with traffic-light dots."] },
  "windows-window-frame": { "howToUse": ["Place UI captures inside a clean Windows titlebar frame for documentation."] },
  "phone-mockup": { "howToUse": ["Wrap mobile app screenshots inside a crisp smartphone bezel frame."] },
  "laptop-mockup": { "howToUse": ["Display widescreen captures inside a stylized laptop screen and base silhouette."] },
  "image-metadata": { "howToUse": ["Inspect camera make/model, EXIF tags, GPS coordinates, and file segments offline."] },
  "remove-metadata": { "howToUse": ["Upload a JPEG or PNG to losslessly remove EXIF, XMP, and GPS segments without re-encoding."] },
  "remove-background": { "howToUse": ["Pick a solid background color, adjust tolerance and edge feather, and save transparent PNG."] },
  "remove-white-background": { "howToUse": ["Tune white threshold and feathering to turn paper or logo whites transparent."] },
  "signature-extractor": { "howToUse": ["Adjust luminance cutoff to lift dark handwritten ink cleanly onto a transparent PNG."] },
  "green-screen-remover": { "howToUse": ["Key out studio green or blue backdrops cleanly with adjustable tolerance and feathering."] },
  "favicon-generator": { "howToUse": ["Upload a square logo or customize initials to download favicon.ico plus PNGs and manifest ZIP."] },
  "text-favicon": { "howToUse": ["Enter 1-3 characters or emoji, choose rounded/circle shape, and download favicon.ico or ZIP."] },
  "image-to-ico": { "howToUse": ["Convert any logo image into a multi-size 16/32/48/64px Windows .ico file."] },
  "app-icon-generator": { "howToUse": ["Generate all iOS, Android, and Play Store launcher icon sizes in one ZIP archive."] },
  "sprite-sheet-generator": { "howToUse": ["Upload icons to pack one PNG sprite sheet alongside generated CSS background-position rules."] },
  "placeholder-image": { "howToUse": ["Set width, height, custom label, and colors to download wireframe placeholder PNGs."] },
  "svg-to-png": { "howToUse": ["Paste or upload SVG markup, choose pixel size, and rasterize cleanly to transparent PNG."] },
  "background-generator": { "howToUse": ["Pick colors and density, click Randomize, and download organic wallpaper PNGs."] },
  "mesh-gradient-generator": { "howToUse": ["Blend 3 custom colors cleanly into soft radial mesh gradients for UI headers."] },
  "pattern-generator": { "howToUse": ["Generate seamless repeating geometric pattern PNGs with custom colors and scale."] },
  "noise-texture-generator": { "howToUse": ["Adjust grain density and base tint to export fine analog paper noise PNGs."] },
  "css-pattern-generator": { "howToUse": ["Pick Dots, Blueprint Grid, Diagonal Stripes, or Checkerboard and copy pure CSS code."] },
  "gif-maker": { "howToUse": ["Upload frame images, adjust frame delay in ms, and download looping GIF89a output."] },
  "gif-frames": { "howToUse": ["Upload an animated GIF (or test with sample GIF) to extract individual PNG frames."] },
  "webcam-photo": { "howToUse": ["Allow camera access, click Start Camera, and take crisp PNG snapshots offline."] },
  "images-to-pdf": { "howToUse": ["Upload PNG/JPG/WebP files, choose Fit or A4 layout, and save a combined PDF."] },
  "pdf-to-images": { "howToUse": ["Upload a PDF (or load the built-in sample) to render each page cleanly as PNG."] },
  "pdf-images": { "howToUse": ["Inspect PDF image XObjects and download embedded JPEG assets directly."] },
  "pdf-viewer": { "howToUse": ["Upload a PDF to read pages privately, zoom in/out, or search text across all pages."] },
  "pdf-presentation": { "howToUse": ["Open any PDF slide deck and click Fullscreen Slides for clean presentation playback."] },
  "pdf-compare": { "howToUse": ["Upload original and revised PDFs to view Side-by-Side, Pixel Difference, or Overlay Blend scores."] },
  "pdf-screenshot": { "howToUse": ["Drag a rectangle over any PDF page diagram to crop and save a high-res PNG snapshot."] },
  "pdf-to-text": { "howToUse": ["Extract clean selectable text page-by-page from PDFs and copy or save as TXT."] },
  "pdf-word-counter": { "howToUse": ["Inspect total words, character counts, estimated reading time, and per-page word counts."] },
  "pdf-to-html": { "howToUse": ["Convert PDF text layers into semantic HTML sections and download cleanly."] },
  "pdf-to-webp": { "howToUse": ["Choose a render scale (72-144 DPI) to convert PDF pages into WebP images and ZIP."] },
  "pdf-to-jpg": { "howToUse": ["Render every PDF page as JPEG images and save individually or inside a single ZIP."] },
  "pdf-to-png": { "howToUse": ["Export crisp lossless PNG images from PDF pages at your preferred DPI scale."] },
  "pdf-merge": { "howToUse": ["Add multiple PDFs, reorder them with arrow buttons, and download the combined PDF."] },
  "pdf-split": { "howToUse": ["Choose every 1 page, every N pages, or a custom range to split PDFs cleanly into a ZIP."] },
  "pdf-extract": { "howToUse": ["Enter comma-separated pages or ranges (e.g. 1, 3-4) to save selected pages as a new PDF."] },
  "pdf-delete-pages": { "howToUse": ["Specify unwanted page numbers or ranges to remove them and save a clean PDF."] },
  "pdf-delete-blank": { "howToUse": ["List blank or unwanted page ranges like 2-4, 9 to strip them from your document."] },
  "pdf-extract-odd-even": { "howToUse": ["Keep odd pages, even pages, or split both into separate PDFs inside one ZIP."] },
  "pdf-reorder": { "howToUse": ["Inspect page thumbnails and shift pages left/right before exporting your reordered PDF."] },
  "pdf-organizer": { "howToUse": ["Move, rotate, duplicate, reverse, or remove pages visually from an interactive grid."] },
  "pdf-rotate": { "howToUse": ["Rotate individual pages or all pages at once in 90-degree increments."] },
  "pdf-duplicate": { "howToUse": ["Click + on any page thumbnail to clone that page within your exported PDF."] },
  "pdf-reverse": { "howToUse": ["Reverse an entire PDF document back-to-front in one click."] },
  "pdf-interleave": { "howToUse": ["Upload front and back scan PDFs to collate them cleanly in alternating order."] },
  "pdf-n-up": { "howToUse": ["Select 2-up, 4-up, 6-up, or 9-up grid imposition to save paper when printing."] },
  "pdf-booklet": { "howToUse": ["Automatically reorder and pair pages 2-up onto landscape sheets for saddle-stitch folding."] },
  "pdf-crop": { "howToUse": ["Specify margin points to trim evenly from all four edges of every PDF page."] },
  "pdf-resize": { "howToUse": ["Scale all PDF pages uniformly onto A4, US Letter, A3, A5, or Legal sheets."] },
  "pdf-margins": { "howToUse": ["Add extra white margin padding in points around every PDF page for notes or binding."] },
  "pdf-editor": { "howToUse": ["Pick Text Note, Highlight Box, or Redact Box, mark up pages on the canvas, and save PDF."] },
  "pdf-studio": { "howToUse": ["Navigate pages, add annotations or comments, and export edited PDFs offline."] },
  "pdf-annotate": { "howToUse": ["Drag yellow highlight bars or click to place notes on study PDFs cleanly."] },
  "pdf-sign": { "howToUse": ["Draw on the signature pad or render typed text, then click any page to place your signature."] },
  "pdf-redact": { "howToUse": ["Search terms to auto-mark or drag blackout boxes, then click Flatten & Export Redacted PDF."] },
  "pdf-watermark": { "howToUse": ["Customize diagonal watermark text, opacity, and brand color before downloading."] },
  "pdf-page-numbers": { "howToUse": ["Choose numbering style and page position to number every page cleanly."] },
  "pdf-header-footer": { "howToUse": ["Use {p}, {n}, and {date} placeholders to stamp headers and footers across all pages."] },
  "pdf-add-date": { "howToUse": ["Enter any date string and corner placement to stamp all pages consistently."] },
  "pdf-bates": { "howToUse": ["Set prefix, start number, and zero-padding width for sequential legal Bates stamping."] },
  "pdf-flatten": { "howToUse": ["Lock interactive AcroForm fields permanently into static page graphics."] },
  "pdf-compress": { "howToUse": ["Use lossless cleanup or strong JPEG page rasterization to shrink large PDF files."] },
  "pdf-inspector": { "howToUse": ["Inspect and update Title, Author, Subject, and Creator metadata fields cleanly."] },
  "pdf-remove-metadata": { "howToUse": ["Strip Info dictionary entries and XMP metadata streams in one click before sharing."] },
  "pdf-size-analyzer": { "howToUse": ["Break down how much size comes from images, content streams, and XRef overhead."] },
  "pdf-structure": { "howToUse": ["Audit PDF header version, encryption, accessibility tagging, fonts, images, and color spaces."] },
  "pdf-page-counter": { "howToUse": ["Count pages and check paper standard (A4 / Letter) and orientation."] },
  "pdf-page-dimensions": { "howToUse": ["View a page-by-page table of dimensions in points, millimeters, and rotation angles."] },
  "pdf-version": { "howToUse": ["Inspect %PDF version, Fast Web View linearization, encryption, and tagging status."] },
  "pdf-fonts": { "howToUse": ["List every PDF font name, subtype, and whether a FontDescriptor is embedded."] },
  "pdf-attachments": { "howToUse": ["Detect embedded /Filespec file streams and download attached assets cleanly."] },
  "pdf-color-space": { "howToUse": ["Verify whether pages use DeviceRGB, print-ready DeviceCMYK, or DeviceGray."] },
  "pdf-unlock": { "howToUse": ["Enter the PDF open password to decrypt and export an unlocked PDF locally."] },
  "pdf-protect": { "howToUse": ["Encrypt your PDF locally with RC4-128 user and owner passwords plus print/copy flags."] },
  "pdf-change-password": { "howToUse": ["Set new user and owner passwords and re-encrypt your PDF document client-side."] },
  "pdf-restrict": { "howToUse": ["Disable printing or clipboard text copying with an owner permissions password."] },
  "text-to-pdf": { "howToUse": ["Type or upload plain text files to compile clean paginated A4 PDF documents."] },
  "markdown-to-pdf": { "howToUse": ["Write Markdown headings, lists, and prose with live HTML preview and PDF export."] },
  "docx-to-pdf": { "howToUse": ["Upload a .docx Word document to extract paragraphs locally into a selectable PDF."] },
  "pptx-to-pdf": { "howToUse": ["Upload a .pptx PowerPoint deck to convert slide XML into widescreen PDF pages."] },
  "xlsx-to-pdf": { "howToUse": ["Upload an .xlsx workbook or .csv sheet to render clean tabular PDF grids."] },
  "html-to-pdf": { "howToUse": ["Paste or load HTML markup to sanitize safely and export formatted PDF pages."] },
  "latex-editor": { "howToUse": ["Write LaTeX sections, titles, authors, and bullet lists with live preview and PDF export."] },
  "citation-generator": { "howToUse": ["Enter author, year, title, and journal or URL to copy APA 7, MLA 9, Chicago, IEEE, or BibTeX."] },
  "cornell-notes": { "howToUse": ["Fill in lecture cues, detailed notes, and summary, then download a formatted PDF or Markdown file."] },
  "class-timetable": { "howToUse": ["Add weekly courses with day, start/end hours, and room to export a PNG schedule or .ics calendar."] },
  "gpa-what-if": { "howToUse": ["Enter completed GPA/credits and planned course grades to simulate cumulative GPA impact."] },
  "grade-curve-calculator": { "howToUse": ["Paste raw exam scores and switch between square-root, top-score, flat bump, and bell curves."] },
  "study-planner": { "howToUse": ["Enter exam date, daily study hours, and syllabus topics to distribute daily revision targets."] },
  "resume-builder": { "howToUse": ["Edit education, experience bullets, and skills with live preview and download an ATS-clean PDF."] },
  "function-plotter": { "howToUse": ["Enter up to three equations in x, zoom in/out, hover to trace values, and save graph PNG."] },
  "periodic-table": { "howToUse": ["Search by symbol, name, or atomic number—or filter by group—to inspect all 118 elements."] },
  "electron-configuration": { "howToUse": ["Enter element symbol or atomic number plus ionic charge to inspect orbitals and noble-gas config."] },
  "chemical-nomenclature": { "howToUse": ["Search common ionic, acid, and covalent formulas or IUPAC names to view ion breakdowns."] },
  "kmap-solver": { "howToUse": ["Pick 2–4 variables and click cells to toggle 0, 1, and don't-care X for minimal SOP output."] },
  "graph-visualizer": { "howToUse": ["Switch between BFS, DFS, Dijkstra shortest path, or custom Binary Search Tree traversals."] },
  "logic-gate-simulator": { "howToUse": ["Select Half Adder, Full Adder, or logic gates and toggle input switches against the truth table."] },
  "flowchart-studio": { "howToUse": ["Write arrows like Start -> {Valid?} -> End : Yes to generate crisp SVG/PNG flowcharts."] },
  "openapi-viewer": { "howToUse": ["Paste any OpenAPI 3.x JSON document to inspect HTTP methods, endpoints, and parameters."] },
  "teleprompter": { "howToUse": ["Paste your speech, set WPM speed and mirror mode, and click Scroll for smooth pacing."] },
  "typing-test": { "howToUse": ["Choose Prose or Code mode and start typing immediately to track live net WPM and accuracy."] },
  "speech-to-text": { "howToUse": ["Select language, allow microphone access, click Start Dictation, and save transcript as TXT."] },
  "passport-photo": { "howToUse": ["Upload a portrait, choose US 2x2 in or 35x45mm framing, and download single or 4x6 sheet PNG."] },
  "rent-vs-buy": { "howToUse": ["Enter home price, mortgage APR, monthly rent, and investment return to find your break-even year."] },
  "fire-calculator": { "howToUse": ["Input annual spending, savings, portfolio balance, and SWR to project years to financial independence."] }
};
