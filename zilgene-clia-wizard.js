/* Zilgene CLIA application wizard v2 — CMS-116 (04/2026) + CMS-209. */
(function(){var s=document.createElement('style');s.textContent="#zgw{--ac:#0b5d63;--ac2:#e6f1f1;--ink:#1b1f24;--mut:#5b6670;--line:#d6dde2;--soft:#f4f7f8;--bad:#b3261e;--badbg:#fbeceb;--warn:#8a5300;--warnbg:#fdf3e1;--ok:#1d6b3a;\n  color:var(--ink);background:#fff;font-family:inherit;font-size:16px;line-height:1.5;max-width:1000px;margin:0 auto;border:1px solid var(--line);border-radius:10px;overflow:hidden;text-align:left;color-scheme:light}\n#zgw *{box-sizing:border-box;min-width:0}\n#zgw h2{font-size:clamp(24px,3vw,30px);line-height:1.15;margin:0 0 14px;color:var(--ink);letter-spacing:0}\n#zgw h3{font-size:18px;margin:26px 0 10px;color:var(--ink);letter-spacing:0}\n#zgw p{margin:0 0 12px}\n#zgw a{color:var(--ac)}\n#zgw .zg-nav{display:flex;overflow-x:auto;background:var(--soft);border-bottom:1px solid var(--line)}\n#zgw .zg-nav button{flex:1 0 auto;display:flex;align-items:center;gap:8px;padding:12px 14px;border:0;border-bottom:3px solid transparent;background:none;font:inherit;font-size:14px;color:var(--mut);cursor:pointer;white-space:nowrap;min-height:48px}\n#zgw .zg-nav button i{font-style:normal;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;border:1px solid var(--line);background:#fff;font-size:12px}\n#zgw .zg-nav button.on{color:var(--ink);border-bottom-color:var(--ac);font-weight:600}\n#zgw .zg-nav button.on i{background:var(--ac);border-color:var(--ac);color:#fff}\n#zgw .zg-nav button.done i{background:var(--ac2);border-color:var(--ac);color:var(--ac)}\n#zgw .zg-nav em{font-style:normal;background:var(--bad);color:#fff;border-radius:10px;font-size:11px;padding:0 6px}\n#zgw .zg-body{padding:22px clamp(16px,3vw,32px) 8px}\n#zgw .zg-foot{display:flex;justify-content:space-between;gap:12px;padding:16px clamp(16px,3vw,32px) 22px;border-top:1px solid var(--line);margin-top:20px}\n#zgw .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 16px;margin:6px 0 10px}\n#zgw .grid.three{grid-template-columns:repeat(3,minmax(0,1fr))}\n#zgw .grid.four{grid-template-columns:2fr 2fr 1fr 2fr}\n#zgw .grid .wide{grid-column:1/-1}\n#zgw .grid.ol{grid-template-columns:1fr 2fr 44px;align-items:end}\n#zgw .f{display:flex;flex-direction:column;gap:4px;font-size:14px;color:var(--mut)}\n#zgw .f>span{font-weight:500;color:var(--ink)}\n#zgw .f em{font-style:normal;color:var(--mut);font-weight:400;font-size:13px}\n#zgw .f small,#zgw small{color:var(--mut);font-size:13px;display:block}\n#zgw input,#zgw select,#zgw textarea{font:inherit;font-size:16px;color:var(--ink);background:#fff;border:1px solid #b9c3ca;border-radius:6px;padding:9px 10px;min-height:44px;width:100%}\n#zgw input[readonly]{background:var(--soft)}\n#zgw input:focus-visible,#zgw select:focus-visible,#zgw button:focus-visible,#zgw textarea:focus-visible,#zgw a:focus-visible{outline:3px solid #7fb3b6;outline-offset:1px}\n#zgw .seg{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:0 0 12px}\n#zgw .opt{display:flex;gap:10px;align-items:flex-start;border:1px solid var(--line);border-radius:8px;padding:12px;cursor:pointer;background:#fff}\n#zgw .opt:has(input:checked){border-color:var(--ac);background:var(--ac2)}\n#zgw .opt input,#zgw .ck input,#zgw .chip input{width:20px;height:20px;min-height:0;margin:2px 0 0;flex:none;accent-color:var(--ac)}\n#zgw .opt b{display:block;font-weight:600}\n#zgw .ck{display:flex;gap:10px;align-items:center;margin:4px 0 10px;cursor:pointer}\n#zgw .q{font-weight:500;margin:16px 0 8px}\n#zgw .tag{font-weight:400;font-size:13px;background:var(--warnbg);color:var(--warn);border-radius:4px;padding:1px 6px}\n#zgw .lead{color:var(--mut)}\n#zgw .small{font-size:13px;color:var(--mut)}\n#zgw .callout{background:var(--soft);border-left:4px solid var(--ac);padding:12px 14px;border-radius:6px;margin:16px 0}\n#zgw .callout .f{margin-top:10px}\n#zgw .btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:10px 18px;border-radius:6px;border:1px solid var(--ac);background:var(--ac);color:#fff;font:inherit;font-weight:600;cursor:pointer;text-decoration:none}\n#zgw .btn.ghost{background:#fff;color:var(--ac)}\n#zgw .btn[disabled]{opacity:.45;cursor:not-allowed}\n#zgw .link{background:none;border:0;color:var(--ac);font:inherit;font-size:14px;cursor:pointer;padding:8px 0;text-decoration:underline;min-height:36px}\n#zgw .link.danger{color:var(--bad)}\n#zgw .x{border:1px solid var(--line);background:#fff;border-radius:6px;width:40px;height:40px;font-size:20px;line-height:1;color:var(--mut);cursor:pointer}\n#zgw .hours{display:grid;gap:6px}\n#zgw .hr{display:grid;grid-template-columns:110px minmax(0,1fr) minmax(0,1fr);gap:10px;align-items:end}\n#zgw .hr b{padding-bottom:11px;font-weight:500}\n#zgw .hr+.hr .f>span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}\n#zgw .card{border:1px solid var(--line);border-radius:8px;padding:12px 16px 10px;margin:14px 0}\n#zgw legend{font-weight:600;padding:0 6px}\n#zgw .adder{display:grid;gap:8px;margin-bottom:10px}\n#zgw .res{display:grid;gap:4px;max-height:340px;overflow-y:auto}\n#zgw .res:empty{display:none}\n#zgw .res button{display:flex;justify-content:space-between;gap:12px;align-items:baseline;flex-wrap:wrap;text-align:left;padding:10px 12px;border:1px solid var(--line);border-radius:6px;background:#fff;font:inherit;cursor:pointer;min-height:44px}\n#zgw .res button:hover{border-color:var(--ac);background:var(--ac2)}\n#zgw .empty{color:var(--mut);font-style:italic}\n#zgw .sum{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:1px;background:var(--line);border:1px solid var(--line);border-radius:8px;overflow:hidden;margin:14px 0}\n#zgw .sum>div{background:#fff;padding:10px 12px}\n#zgw .sum span{font-size:13px;color:var(--mut);display:block}\n#zgw .sum b{font-size:22px;display:block;line-height:1.2}\n#zgw .sum .cert{background:var(--ac2)}\n#zgw .sum .cert b{font-size:16px;color:var(--ac)}\n#zgw .scroll{overflow-x:auto}\n#zgw table.tt{width:100%;min-width:860px;border-collapse:collapse;font-size:14px;table-layout:fixed}\n#zgw .tt th{text-align:left;font-size:13px;color:var(--mut);font-weight:500;padding:6px;border-bottom:1px solid var(--line)}\n#zgw .tt td{padding:5px 4px;border-bottom:1px solid var(--line);vertical-align:top}\n#zgw .tt input,#zgw .tt select{min-height:40px;padding:7px 8px;font-size:15px}\n#zgw .tt .num{max-width:110px}\n#zgw .tt small{margin-top:3px}\n#zgw .chips{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}\n#zgw .chip{display:inline-flex;gap:8px;align-items:center;border:1px solid var(--line);border-radius:20px;padding:6px 12px;cursor:pointer;font-size:14px;background:#fff;min-height:40px}\n#zgw .chip:has(input:checked){border-color:var(--ac);background:var(--ac2)}\n#zgw .chip.sm{font-size:13px;padding:4px 10px;min-height:36px}\n#zgw .chips select{width:auto;min-height:36px;font-size:14px;padding:4px 8px}\n#zgw .sub{margin:8px 0;padding:8px 0 0;border-top:1px dashed var(--line)}\n#zgw .sub>span{font-size:14px;font-weight:500}\n#zgw .block{display:block;margin-top:4px}\n#zgw .req{background:var(--soft);border-radius:8px;padding:12px 16px;margin:10px 0}\n#zgw .req ul{list-style:none;margin:6px 0 0;padding:0;columns:2 260px;font-size:14px}\n#zgw .req li{padding:2px 0;break-inside:avoid}\n#zgw .req .ok{color:var(--ok)}\n#zgw .req .no{color:var(--bad)}\n#zgw .result{background:var(--ac);color:#fff;border-radius:8px;padding:16px 18px;margin-bottom:8px}\n#zgw .result span{font-size:13px;opacity:.85}\n#zgw .result h3{color:#fff;margin:2px 0 6px;font-size:22px}\n#zgw .result p{margin:0}\n#zgw h3.bad{color:var(--bad)}\n#zgw h3.warn{color:var(--warn)}\n#zgw .good{color:var(--ok);font-weight:600;margin-top:16px}\n#zgw .iss{list-style:none;padding:0;margin:0;display:grid;gap:6px}\n#zgw .iss li{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:8px 12px;border-radius:6px;font-size:14px}\n#zgw .iss.b li{background:var(--badbg);border-left:4px solid var(--bad)}\n#zgw .iss.c li{background:var(--warnbg);border-left:4px solid #d08a00}\n#zgw .iss .link{flex:none;padding:0}\n#zgw .dl{display:flex;flex-wrap:wrap;gap:10px;margin:10px 0}\n#zgw .note{min-height:1.5em;font-size:14px}\n#zgw .note textarea{margin-top:8px;font-size:13px}\n#zgw .steps{padding-left:22px;margin:0 0 12px}\n#zgw .steps li{margin:4px 0}\n#zgw .guide{margin:18px 0;font-size:14px}\n#zgw .guide summary{cursor:pointer;color:var(--ac);font-weight:500;min-height:36px;display:flex;align-items:center}\n#zgw .row{display:flex;gap:12px;align-items:center;flex-wrap:wrap}\n@media (max-width:640px){\n  #zgw .grid,#zgw .grid.three,#zgw .grid.four{grid-template-columns:minmax(0,1fr)}\n  #zgw .zg-nav button span{display:none}\n  #zgw .zg-nav button.on span{display:inline}\n  #zgw .hr{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}\n  #zgw .hr b{grid-column:1/-1;padding:0}\n  #zgw .hr+.hr .f>span{position:static;width:auto;height:auto;clip:auto}\n  #zgw .stack thead{display:none}\n  #zgw .stack tr{display:grid;padding:10px 0;border-bottom:1px solid var(--line)}\n  #zgw .stack td{border:0;padding:3px 0;display:grid;grid-template-columns:7.5em minmax(0,1fr);gap:6px;align-items:center}\n  #zgw .stack td::before{content:attr(data-l);font-size:13px;color:var(--mut)}\n  #zgw .stack td:last-child{grid-template-columns:1fr;justify-items:end}\n  #zgw .tt .num{max-width:none}\n  #zgw table.tt{min-width:0;table-layout:auto}\n  #zgw .stack colgroup{display:none}\n  #zgw .iss li{flex-direction:column;align-items:flex-start}\n}\n@media (prefers-reduced-motion:reduce){#zgw *{transition:none!important;animation:none!important}}\n";document.head.appendChild(s);})();
/* Zilgene CLIA wizard — core logic (catalog, rules, CMS-116 / CMS-209 filling).
   Works in the browser (window.ZGCore) and in Node (module.exports). Needs pdf-lib. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ZGCore = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ---------- Specialties ---------- */
  // key: internal id; code: CMS-116 code; name; group: section 8 volume group; n209: CMS-209 specialty number
  const SPECS = [
    { key: '010T', code: '010', name: 'Histocompatibility — transplant', group: 'histo', n209: 16 },
    { key: '010N', code: '010', name: 'Histocompatibility — nontransplant', group: 'histo', n209: 16 },
    { key: '110', code: '110', name: 'Bacteriology', group: 'micro', n209: 1 },
    { key: '115', code: '115', name: 'Mycobacteriology', group: 'micro', n209: 2 },
    { key: '120', code: '120', name: 'Mycology', group: 'micro', n209: 3 },
    { key: '130', code: '130', name: 'Parasitology', group: 'micro', n209: 4 },
    { key: '140', code: '140', name: 'Virology', group: 'micro', n209: 5 },
    { key: '210', code: '210', name: 'Syphilis serology', group: 'di', n209: 6 },
    { key: '220', code: '220', name: 'General immunology', group: 'di', n209: 6 },
    { key: '310', code: '310', name: 'Routine chemistry', group: 'chem', n209: 7 },
    { key: '320', code: '320', name: 'Urinalysis', group: 'chem', n209: 7 },
    { key: '330', code: '330', name: 'Endocrinology', group: 'chem', n209: 7 },
    { key: '340', code: '340', name: 'Toxicology', group: 'chem', n209: 7 },
    { key: '400', code: '400', name: 'Hematology', group: 'hem', n209: 8 },
    { key: '510', code: '510', name: 'ABO group & Rh type', group: 'ih', n209: 9 },
    { key: '520', code: '520', name: 'Antibody detection (transfusion)', group: 'ih', n209: 9 },
    { key: '530', code: '530', name: 'Antibody detection (nontransfusion)', group: 'ih', n209: 9 },
    { key: '540', code: '540', name: 'Antibody identification', group: 'ih', n209: 9 },
    { key: '550', code: '550', name: 'Compatibility testing', group: 'ih', n209: 9 },
    { key: '610', code: '610', name: 'Histopathology', group: 'path', n209: 12 },
    { key: '610D', code: '610', name: 'Histopathology — dermatopathology', group: 'path', n209: 13 },
    { key: '610O', code: '610', name: 'Histopathology — ophthalmic pathology', group: 'path', n209: 14 },
    { key: '620', code: '620', name: 'Oral pathology', group: 'path', n209: 15 },
    { key: '630', code: '630', name: 'Cytology', group: 'path', n209: 11 },
    { key: '800', code: '800', name: 'Radiobioassay', group: 'radio', n209: 10 },
    { key: '900', code: '900', name: 'Clinical cytogenetics', group: 'cyto', n209: 17 },
  ];
  const SPEC = Object.fromEntries(SPECS.map(s => [s.key, s]));

  const SPECS_209 = ['', 'Bacteriology', 'Mycobacteriology', 'Mycology', 'Parasitology', 'Virology',
    'Diagnostic immunology', 'Chemistry', 'Hematology', 'Immunohematology', 'Radiobioassay', 'Cytology',
    'Histopathology', 'Dermatopathology', 'Ophthalmic pathology', 'Oral pathology', 'Histocompatibility',
    'Clinical cytogenetics'];

  // CMS-116 section 8 field map: volume field per group; checkbox + accrediting-organization field per specialty code
  const S8_GROUP_VOL = { histo: '5-7-1', micro: '5-7-2', di: '5-7-3', chem: '5-7-4', hem: '5-7-5', ih: '5-7-6', path: '5-7-7', radio: '5-7-8', cyto: '5-7-9' };
  const S8_BOX = {
    '010T': ['CheckBox5-1', '5-7-1-1'], '010N': ['CheckBox5-2', '5-7-1-2'],
    '110': ['CheckBox5-3', '5-7-2-1'], '115': ['CheckBox5-4', '5-7-2-2'], '120': ['CheckBox5-5', '5-7-2-3'],
    '130': ['CheckBox5-6', '5-7-2-4'], '140': ['CheckBox5-7', '5-7-2-5'],
    '210': ['CheckBox5-8', '5-7-3-1'], '220': ['CheckBox5-9', '5-7-3-2'],
    '310': ['CheckBox5-10', '5-7-4-1'], '320': ['CheckBox5-11', '5-7-4-2'], '330': ['CheckBox5-12', '5-7-4-3'], '340': ['CheckBox5-13', '5-7-4-4'],
    '400': ['CheckBox5-14', '5-7-5-1'],
    '510': ['CheckBox5-15', '5-7-6-1'], '520': ['CheckBox5-16', '5-7-6-2'], '530': ['CheckBox5-17', '5-7-6-3'], '540': ['CheckBox5-18', '5-7-6-4'], '550': ['CheckBox5-19', '5-7-6-5'],
    '610': ['CheckBox5-20', '5-7-7-1'], '620': ['CheckBox5-21', '5-7-7-2'], '630': ['CheckBox5-22', '5-7-7-3'],
    '800': ['CheckBox5-23', '5-7-8-1'], '900': ['CheckBox5-24', '5-7-9-1'],
  };
  const boxKey = k => (k === '610D' || k === '610O') ? '610' : k;

  /* ---------- PPM procedures (CMS-116 section 7) ---------- */
  const PPM = [
    { id: 'ppm1', a: 'Direct wet mount preparations (bacteria, fungi, parasites, human cellular elements)', s: '130' },
    { id: 'ppm2', a: 'Potassium hydroxide (KOH) preparations', s: '120' },
    { id: 'ppm3', a: 'Pinworm examinations', s: '130' },
    { id: 'ppm4', a: 'Fern tests', s: '' },
    { id: 'ppm5', a: 'Post-coital direct, qualitative examinations of vaginal or cervical mucous', s: '' },
    { id: 'ppm6', a: 'Urine sediment examinations', s: '320' },
    { id: 'ppm7', a: 'Nasal smears for granulocytes', s: '' },
    { id: 'ppm8', a: 'Fecal leukocyte examinations', s: '' },
    { id: 'ppm9', a: 'Qualitative semen analysis (presence or absence of sperm and motility)', s: '400' },
  ];

  /* ---------- Analyte catalog ----------
     [analyte, default specialty key, allowed complexities: W waived, M moderate, H high] */
  const RAW = [
    // Bacteriology
    ['Gram stain', '110', 'MH'], ['Aerobic bacterial culture|one per test request per specimen', '110', 'H'], ['Anaerobic bacterial culture', '110', 'H'],
    ['Urine culture', '110', 'MH'], ['Blood culture', '110', 'H'], ['Antimicrobial susceptibility testing|one per antibiotic group per organism', '110', 'H'],
    ['Group A Streptococcus antigen', '110', 'WM'], ['Group A Streptococcus (NAAT/PCR)', '110', 'WMH'],
    ['Group B Streptococcus (NAAT/PCR)', '110', 'MH'], ['Chlamydia trachomatis (NAAT/PCR)', '110', 'WMH'],
    ['Neisseria gonorrhoeae (NAAT/PCR)', '110', 'WMH'], ['Helicobacter pylori antigen', '110', 'WM'],
    ['Clostridioides difficile toxin / NAAT', '110', 'MH'], ['Gastrointestinal pathogen panel (NAAT/PCR)', '110', 'MH'],
    ['Bacterial vaginosis / vaginitis panel (NAAT/PCR)', '110', 'MH'], ['MRSA / Staphylococcus aureus (NAAT/PCR)', '110', 'MH'],
    ['Mycoplasma genitalium (NAAT/PCR)', '110', 'MH'], ['Urinary tract infection panel (PCR)', '110', 'H'],
    ['Wound / nail pathogen panel (PCR)', '110', 'H'], ['Bordetella pertussis (NAAT/PCR)', '110', 'MH'],
    ['Legionella urinary antigen', '110', 'M'], ['Streptococcus pneumoniae urinary antigen', '110', 'M'],
    // Mycobacteriology
    ['Acid-fast (AFB) smear', '115', 'H'], ['Mycobacterial culture', '115', 'H'],
    ['Mycobacterium tuberculosis (NAAT/PCR)', '115', 'MH'], ['Mycobacterial susceptibility testing', '115', 'H'],
    // Mycology
    ['Fungal culture', '120', 'H'], ['Dermatophyte test medium (DTM)', '120', 'M'], ['Candida (NAAT/PCR)', '120', 'MH'],
    ['Cryptococcal antigen', '120', 'M'], ['Onychomycosis / dermatophyte panel (PCR)', '120', 'H'],
    // Parasitology
    ['Ova and parasites', '130', 'H'], ['Trichomonas vaginalis (antigen or NAAT/PCR)', '130', 'WMH'],
    ['Giardia / Cryptosporidium antigen', '130', 'M'], ['Malaria smear', '130', 'H'],
    // Virology
    ['Influenza A/B antigen', '140', 'WM'], ['Influenza A/B (NAAT/PCR)', '140', 'WMH'],
    ['SARS-CoV-2 antigen', '140', 'WM'], ['SARS-CoV-2 (NAAT/PCR)', '140', 'WMH'],
    ['RSV antigen', '140', 'WM'], ['RSV (NAAT/PCR)', '140', 'WMH'], ['Respiratory pathogen panel (NAAT/PCR)', '140', 'MH'],
    ['HPV, high-risk (NAAT)', '140', 'H'], ['HSV-1/HSV-2 (NAAT/PCR)', '140', 'MH'], ['HIV-1 viral load', '140', 'H'],
    ['HCV viral load', '140', 'H'], ['HBV viral load', '140', 'H'], ['CMV (NAAT/PCR)', '140', 'H'], ['Viral culture', '140', 'H'],
    // Syphilis serology
    ['RPR', '210', 'M'], ['Treponemal antibody (TP-PA, FTA-ABS, EIA/CIA)', '210', 'MH'], ['Syphilis antibody (rapid)', '210', 'W'],
    // General immunology
    ['Antinuclear antibody (ANA)', '220', 'MH'], ['Rheumatoid factor', '220', 'M'], ['Antistreptolysin O (ASO)', '220', 'M'],
    ['Hepatitis B surface antigen', '220', 'M'], ['Hepatitis B antibodies', '220', 'M'], ['Hepatitis C antibody', '220', 'WM'],
    ['Hepatitis A antibody', '220', 'M'], ['HIV-1/2 antigen/antibody', '220', 'WM'], ['Mononucleosis heterophile antibody', '220', 'WM'],
    ['Rubella IgG', '220', 'M'], ['Varicella IgG', '220', 'M'], ['Allergen-specific IgE|count each allergen as one test', '220', 'M'],
    ['Immunoglobulins (IgG, IgA, IgM)', '220', 'M'], ['Complement C3 / C4', '220', 'M'], ['Tissue transglutaminase IgA', '220', 'M'],
    ['Lyme disease antibodies', '220', 'MH'], ['Tumor markers (AFP, CA 19-9, CA 125, CA 15-3)', '220', 'M'],
    // Routine chemistry
    ['Albumin', '310', 'MH'], ['Alkaline phosphatase', '310', 'WMH'], ['ALT', '310', 'WMH'], ['AST', '310', 'WMH'],
    ['Amylase', '310', 'MH'], ['Lipase', '310', 'MH'], ['Bilirubin, total', '310', 'MH'], ['Bilirubin, direct', '310', 'MH'],
    ['BUN', '310', 'WMH'], ['Calcium', '310', 'MH'], ['Chloride', '310', 'MH'], ['CO2', '310', 'MH'], ['Creatinine', '310', 'WMH'],
    ['Glucose', '310', 'WMH'], ['Potassium', '310', 'MH'], ['Sodium', '310', 'MH'], ['Protein, total', '310', 'MH'],
    ['Magnesium', '310', 'MH'], ['Phosphorus', '310', 'MH'], ['Uric acid', '310', 'MH'], ['Iron', '310', 'MH'], ['TIBC', '310', 'MH'],
    ['Ferritin', '310', 'MH'], ['Folate', '310', 'MH'], ['Vitamin B12', '310', 'MH'], ['Vitamin D, 25-hydroxy', '310', 'MH'],
    ['Cholesterol, total', '310', 'WMH'], ['HDL cholesterol', '310', 'WMH'], ['LDL cholesterol (direct)', '310', 'MH'],
    ['Triglycerides', '310', 'WMH'], ['Hemoglobin A1c', '310', 'WMH'], ['Creatine kinase (CK)', '310', 'MH'], ['LDH', '310', 'MH'],
    ['GGT', '310', 'MH'], ['Troponin', '310', 'MH'], ['BNP / NT-proBNP', '310', 'MH'], ['PSA', '310', 'MH'], ['C-reactive protein', '310', 'MH'],
    ['Ammonia', '310', 'MH'], ['Lactate', '310', 'WMH'], ['Blood gases (pH, pO2, pCO2)', '310', 'MH'], ['Protein electrophoresis', '310', 'H'],
    ['Urine albumin (microalbumin)', '310', 'WMH'],
    // Urinalysis
    ['Urinalysis, dipstick (macroscopic)|one test regardless of the number of pads', '320', 'WM'], ['Urinalysis, automated', '320', 'M'], ['Urinalysis, microscopic', '320', 'MH'],
    ['Urine specific gravity by refractometer', '320', 'M'],
    // Endocrinology
    ['TSH', '330', 'MH'], ['Free T4', '330', 'MH'], ['T4, total', '330', 'MH'], ['T3', '330', 'MH'], ['Cortisol', '330', 'MH'],
    ['hCG, serum (quantitative)', '330', 'M'], ['hCG, urine (qualitative)', '330', 'WM'], ['Estradiol', '330', 'M'], ['FSH', '330', 'M'],
    ['LH', '330', 'WM'], ['Prolactin', '330', 'M'], ['Testosterone', '330', 'MH'], ['Progesterone', '330', 'M'], ['PTH', '330', 'M'], ['Insulin', '330', 'M'],
    // Toxicology
    ['Drugs of abuse screen (immunoassay)', '340', 'WMH'], ['Drug confirmation (LC-MS/MS or GC-MS)', '340', 'H'], ['Ethanol', '340', 'WM'],
    ['Acetaminophen', '340', 'M'], ['Salicylate', '340', 'M'], ['Digoxin', '340', 'M'], ['Lithium', '340', 'M'], ['Vancomycin', '340', 'M'],
    ['Valproic acid', '340', 'M'], ['Phenytoin', '340', 'M'], ['Carbamazepine', '340', 'M'], ['Lead, blood', '340', 'WMH'],
    // Hematology
    ['WBC count', '400', 'MH'], ['RBC count', '400', 'MH'], ['Hemoglobin', '400', 'WMH'], ['Hematocrit', '400', 'WMH'],
    ['Platelet count', '400', 'MH'], ['WBC differential (automated)|the differential counts as one test', '400', 'MH'], ['WBC differential (manual)', '400', 'H'],
    ['Prothrombin time / INR', '400', 'WMH'], ['Partial thromboplastin time (PTT)', '400', 'MH'], ['Fibrinogen', '400', 'MH'],
    ['D-dimer', '400', 'MH'], ['Reticulocyte count', '400', 'MH'], ['Erythrocyte sedimentation rate (ESR)', '400', 'WM'],
    ['Activated clotting time', '400', 'WM'], ['Flow cytometry immunophenotyping|count each measured marker', '400', 'H'],
    ['Lymphocyte subsets (CD4/CD8)', '400', 'MH'], ['Semen analysis (sperm count)', '400', 'MH'], ['Body fluid cell count', '400', 'MH'],
    // Immunohematology
    ['ABO group', '510', 'MH'], ['Rh(D) type', '510', 'MH'], ['Antibody screen (transfusion)', '520', 'MH'],
    ['Antibody screen (prenatal / nontransfusion)', '530', 'MH'], ['Antibody identification', '540', 'H'], ['Crossmatch (compatibility)', '550', 'MH'],
    // Pathology
    ['Histopathology|count each block, plus special stains', '610', 'H'], ['Special stains|count each stain', '610', 'H'], ['Immunohistochemistry', '610', 'H'],
    ['Dermatopathology|count each block', '610D', 'H'], ['Ophthalmic pathology', '610O', 'H'], ['Oral pathology', '620', 'H'],
    ['Gynecologic cytology (Pap)|count each slide, not each case', '630', 'H'], ['Nongynecologic cytology|count each slide, not each case', '630', 'H'],
    ['Fine needle aspiration cytology', '630', 'H'],
    // Radiobioassay
    ['Red cell volume', '800', 'H'],
    // Cytogenetics
    ['Chromosome analysis (karyotype)|count each specimen type per patient', '900', 'H'], ['FISH (fluorescence in situ hybridization)', '900', 'H'], ['Chromosomal microarray', '900', 'H'],
    // Histocompatibility
    ['HLA typing (transplant)', '010T', 'H'], ['HLA antibody screen', '010T', 'H'], ['HLA crossmatch', '010T', 'H'],
    ['HLA-B27 / disease-associated antigen', '010N', 'H'],
  ];
  const CATALOG = RAW.map(([a, s, k]) => { const [n, h] = a.split('|'); return { a: n, h: h || '', s, k }; });

  const PANELS = [
    { name: 'Comprehensive metabolic panel (CMP)', items: ['Albumin', 'Alkaline phosphatase', 'ALT', 'AST', 'Bilirubin, total', 'BUN', 'Calcium', 'Chloride', 'CO2', 'Creatinine', 'Glucose', 'Potassium', 'Protein, total', 'Sodium'] },
    { name: 'Basic metabolic panel (BMP)', items: ['BUN', 'Calcium', 'Chloride', 'CO2', 'Creatinine', 'Glucose', 'Potassium', 'Sodium'] },
    { name: 'Lipid panel (measured analytes)', items: ['Cholesterol, total', 'HDL cholesterol', 'Triglycerides'] },
    { name: 'Hepatic function panel', items: ['Albumin', 'Alkaline phosphatase', 'ALT', 'AST', 'Bilirubin, direct', 'Bilirubin, total', 'Protein, total'] },
    { name: 'Thyroid panel (TSH + free T4)', items: ['TSH', 'Free T4'] },
    { name: 'CBC with automated differential', items: ['WBC count', 'RBC count', 'Hemoglobin', 'Hematocrit', 'Platelet count', 'WBC differential (automated)'] },
    { name: 'Coagulation (PT/INR + PTT)', items: ['Prothrombin time / INR', 'Partial thromboplastin time (PTT)'] },
    { name: 'Type and screen', items: ['ABO group', 'Rh(D) type', 'Antibody screen (transfusion)'] },
  ];

  const LAB_TYPES = ['Ambulance', 'Ambulatory Surgery Center*', 'Ancillary Testing Site in Health Care Facility', 'Assisted Living Facility',
    'Blood Bank', 'Community Clinic', 'Comp. Outpatient Rehab Facility*', 'End Stage Renal Disease Dialysis Facility*',
    'Federally Qualified Health Center*', 'Health Fair', 'Health Main. Organization', 'Home Health Agency*', 'Hospice*', 'Hospital*',
    'Independent', 'Industrial', 'Insurance', 'Intermediate Care Facilities for Individuals with Intellectual Disabilities*',
    'Mobile Laboratory', 'Pharmacy', 'Physician Office', 'Practitioner Other', 'Prison', 'Public Health Laboratories',
    'Rural Health Clinic*', 'School/Student Health Service', 'Skilled Nursing Facility/Nursing Facility*', 'Tissue Bank/Repositories', 'Other'];

  const CONTROL = [['01', 'Religious affiliation (nonprofit)'], ['02', 'Private nonprofit'], ['03', 'Other nonprofit'], ['04', 'Proprietary (for profit)'],
    ['05', 'City government'], ['06', 'County government'], ['07', 'State government'], ['08', 'Federal government'], ['09', 'Other government']];

  const AOS = [['TJC', 'The Joint Commission', 'CheckBox2-2-4-1'], ['ACHC', 'ACHC', 'CheckBox2-2-4-2'], ['AABB', 'AABB', 'CheckBox2-2-4-3'],
    ['A2LA', 'A2LA', 'CheckBox2-2-4-4'], ['CAP', 'CAP', 'CheckBox2-2-4-5'], ['COLA', 'COLA', 'CheckBox2-2-4-6'], ['ASHI', 'ASHI', 'CheckBox2-2-4-7']];

  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const STATES = 'AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY AS GU MP PR VI'.split(' ');

  const DEGREES = [['MDP', 'MD/DO, board certified in anatomic and/or clinical pathology'], ['MD', 'MD/DO/DPM, other'],
    ['PHD', 'Doctoral degree (PhD, DSc, DrPH) in a chemical, biological or clinical lab science'], ['MS', "Master's degree"],
    ['BS', "Bachelor's degree"], ['AS', "Associate degree"], ['OTH', 'Other']];

  const ROLE_LABEL = { LD: 'Laboratory director', CC: 'Clinical consultant', TC: 'Technical consultant', TS: 'Technical supervisor',
    GS: 'General supervisor', TP: 'Testing personnel', CTGS: 'Cytology general supervisor', CT: 'Cytotechnologist' };

  /* ---------- State ---------- */
  function blankState() {
    const hours = {}; DAYS.forEach(d => hours[d] = { from: '', to: '' });
    return {
      v: 2, region: 'US',
      app: { type: 'initial', otherText: '', startDate: '', effDate: '', clia: '' },
      lab: {
        name: '', tin: '', email1: '', email2: '', email3: '', feeEmail: '', phone: '', fax: '',
        addr1: '', addr2: '', city: '', state: '', zip: '', country: '',
        type: '', typeOther: '', cmsCert: '', ccns: ['', '', ''], h247: false, hours,
        multi: 'no', multiType: '', multiCount: '', sites: [],
        ownerName: '', ownerPhone: '',
      },
      control: { type: '', other: '', foreign: '', country: '' },
      cert: { route: 'compliance', aos: [], specAO: {} },
      tests: [],
      people: [{ id: 'p1', last: '', first: '', mi: '', roles: { LD: true }, tc: [], ts: [], level: 'H', degree: '', license: '', notes: '', phone: '' }],
      otherLabs: [], ldOther: '',
      signer: 'director',
    };
  }

  /* ---------- Helpers ---------- */
  const digits = s => String(s || '').replace(/\D/g, '');
  const num = v => { const n = parseInt(String(v || '').replace(/[^\d]/g, ''), 10); return isFinite(n) ? n : 0; };
  const fmtN = n => Number(n || 0).toLocaleString('en-US');
  const emailOk = e => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(e || '').trim());
  const personName = p => [p.last, p.first].filter(Boolean).join(', ') + (p.mi ? ' ' + p.mi.replace(/\.$/, '') : '');
  const time12 = t => { const m = /^(\d{1,2}):(\d{2})$/.exec(t || ''); if (!m) return t || ''; let h = +m[1]; if (h === 24 || h === 0) return h === 24 ? '12:00 AM (midnight)' : '12:' + m[2] + ' AM'; const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; return h + ':' + m[2] + ' ' + ap; };
  const isoToMDY = iso => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ''); return m ? m[2] + m[3] + m[1] : ''; };
  const parseClia = s => { const m = /^(\d{2})\s*D\s*(\d{7})$/i.exec(String(s || '').trim()); return m ? [m[1], m[2]] : null; };

  function director(st) { return st.people.find(p => p.roles.LD) || null; }

  /* ---------- Derived facts ---------- */
  function analyze(st) {
    const t = st.tests.filter(x => x.a || x.name);
    const waived = t.filter(x => x.cx === 'W');
    const ppm = t.filter(x => x.cx === 'P');
    const mod = t.filter(x => x.cx === 'M');
    const high = t.filter(x => x.cx === 'H');
    const nw = mod.concat(high);
    let cert = 'waiver';
    if (nw.length) cert = st.cert.route === 'accreditation' ? 'accreditation' : 'compliance';
    else if (ppm.length) cert = 'ppm';
    const level = high.length ? 'H' : mod.length ? 'M' : ppm.length ? 'P' : 'W';
    const vol = { waived: 0, ppm: 0, total8: 0, groups: {}, specs: {} };
    waived.forEach(x => vol.waived += num(x.vol));
    ppm.forEach(x => vol.ppm += num(x.vol));
    // section 8 rollup: non-waived + PPM (only for COC / COA)
    const s8 = nw.concat(cert === 'compliance' || cert === 'accreditation' ? ppm : []);
    s8.forEach(x => {
      const sp = SPEC[x.s]; if (!sp) return;
      const v = num(x.vol);
      vol.groups[sp.group] = (vol.groups[sp.group] || 0) + v;
      const bk = boxKey(x.s);
      vol.specs[bk] = (vol.specs[bk] || 0) + v;
      vol.total8 += v;
    });
    // specialties by complexity, as CMS-209 numbers
    const need = { M: new Set(), H: new Set() };
    mod.forEach(x => SPEC[x.s] && need.M.add(SPEC[x.s].n209));
    high.forEach(x => SPEC[x.s] && need.H.add(SPEC[x.s].n209));
    const usedSpecKeys = [...new Set(s8.map(x => x.s).filter(k => SPEC[k]))];
    return { waived, ppm, mod, high, nw, cert, level, vol, need, usedSpecKeys, hasCytology: nw.some(x => x.s === '630') };
  }

  const CERT_NAME = { waiver: 'Certificate of Waiver', ppm: 'Certificate for Provider-Performed Microscopy Procedures (PPM)',
    compliance: 'Certificate of Compliance', accreditation: 'Certificate of Accreditation' };

  /* ---------- Validation ---------- */
  // returns [{lvl:'block'|'check', step, msg}]
  function validate(st) {
    const A = analyze(st), out = [];
    const B = (step, msg) => out.push({ lvl: 'block', step, msg });
    const C = (step, msg) => out.push({ lvl: 'check', step, msg });
    const L = st.lab, intl = st.region === 'INTL';

    // Application
    const ap = st.app;
    if (ap.type === 'initial' && !ap.startDate) B('start', 'Enter the anticipated start date for testing.');
    if (ap.type !== 'initial') {
      if (!parseClia(ap.clia)) B('start', 'Enter the existing CLIA number in the format 45D1234567.');
      if (!ap.effDate) B('start', 'Enter the effective date of the change.');
      if (ap.type === 'other' && !ap.otherText.trim()) B('start', 'Describe the other change.');
    }

    // Laboratory
    if (!L.name.trim()) B('lab', 'Enter the facility name.');
    if (!intl && digits(L.tin).length !== 9) B('lab', 'Enter the 9-digit Federal Tax Identification Number.');
    if (!emailOk(L.email1)) B('lab', 'Enter a valid email address 1.');
    const ems = [L.email1, L.email2, L.email3].map(e => String(e || '').trim().toLowerCase()).filter(Boolean);
    [L.email2, L.email3, L.feeEmail].forEach((e, i) => { if (String(e || '').trim() && !emailOk(e)) B('lab', ['Email address 2', 'Email address 3', 'The fee coupon email'][i] + ' is not a valid address.'); });
    if (new Set(ems).size !== ems.length) B('lab', 'Email addresses 1–3 repeat. Use different addresses or leave the optional ones blank.');
    if (digits(L.phone).length !== 10) B('lab', 'Enter the lab phone number with area code (10 digits).');
    if (L.fax && digits(L.fax).length !== 10) B('lab', 'The fax number needs 10 digits, or leave it blank.');
    if (!L.addr1.trim()) B('lab', 'Enter the facility street address (no P.O. boxes).');
    else if (/\bp\.?\s*o\.?\s*box\b/i.test(L.addr1)) B('lab', 'The facility address must be a physical location, not a P.O. box.');
    if (!L.city.trim()) B('lab', 'Enter the city.');
    if (!intl) {
      if (!STATES.includes(L.state)) B('lab', 'Choose the state.');
      if (![5, 9].includes(digits(L.zip).length)) B('lab', 'Enter a 5- or 9-digit ZIP code.');
    } else if (!L.country.trim()) B('lab', 'Enter the country.');
    if (!L.type) B('lab', 'Choose the type of laboratory.');
    if ((L.type === '22' || L.type === '29') && !L.typeOther.trim()) B('lab', 'Specify the type of laboratory.');
    if (!L.cmsCert) B('lab', 'Say whether the lab is inside a CMS-certified health care facility.');
    if (L.cmsCert === 'yes' && !L.ccns.some(c => c.trim())) B('lab', 'List the CMS Certification Number (CCN) of the facility.');
    if (L.type && LAB_TYPES[+L.type - 1].endsWith('*') && L.cmsCert === 'no') C('lab', 'This facility type is usually CMS-certified. Check whether the lab sits inside a CMS-certified facility with a CCN.');
    if (!L.h247) {
      const any = DAYS.some(d => L.hours[d].from || L.hours[d].to);
      if (!any) B('lab', 'Enter testing hours for at least one day, or check 24/7.');
      DAYS.forEach(d => { const h = L.hours[d]; if ((h.from && !h.to) || (!h.from && h.to)) B('lab', d + ' needs both a start and an end time.'); });
    }
    if (L.multi === 'yes') {
      if (!L.multiType) B('lab', 'Choose which multiple-site exception applies.');
      if (L.multiType !== 'mobile' && !num(L.multiCount)) B('lab', 'Enter the number of sites under the certificate.');
      if (L.multiType && !L.sites.length) B('lab', L.multiType === 'mobile' ? 'List the temporary testing sites (and VINs for mobile units).' : 'List each site under the certificate.');
    }

    // Owner and control
    if (!L.ownerName.trim()) B('owner', 'Enter the owner name (new on the 04/2026 form).');
    if (digits(L.ownerPhone).length !== 10) B('owner', 'Enter the owner phone number with area code (new on the 04/2026 form).');
    if (!st.control.type) B('owner', 'Choose the type of control.');
    if (st.control.type === '03' && !st.control.other.trim()) B('owner', 'Specify the type of nonprofit.');
    if (st.control.type === '09' && !st.control.other.trim()) B('owner', 'Specify the other government (country or province).');
    if (!st.control.foreign) B('owner', 'Answer the foreign ownership or control question.');
    if (st.control.foreign === 'yes' && !st.control.country.trim()) B('owner', 'Enter the country of origin of the foreign entity.');

    // Tests
    const T = st.tests;
    if (!T.length) B('tests', 'Add at least one test.');
    T.forEach((x, i) => {
      const lbl = (x.a || 'Test ' + (i + 1));
      if (!x.a.trim()) B('tests', 'Test row ' + (i + 1) + ' needs an analyte or test.');
      if (!x.cx) B('tests', lbl + ': choose waived, moderate or high complexity for this test system.');
      if (x.cx !== 'P' && !x.name.trim()) B('tests', lbl + ': enter the test system or kit name.');
      if (x.cx !== 'P' && !x.mfr.trim()) B('tests', lbl + ': enter the manufacturer.');
      if (!num(x.vol)) B('tests', lbl + ': enter the estimated annual test volume.');
      if ((x.cx === 'M' || x.cx === 'H') && !SPEC[x.s]) B('tests', lbl + ': choose the specialty or subspecialty.');
      if (x.cx === 'P' && A.nw.length && !SPEC[x.s]) B('tests', lbl + ': choose the specialty this PPM test counts under in section 8.');
    });
    const seen = {};
    T.forEach(x => { const k = (x.a + '|' + x.name + '|' + x.cx).toLowerCase(); if (x.a && seen[k]) C('tests', x.a + ' with ' + (x.name || 'the same test system') + ' is listed twice.'); seen[k] = 1; });
    if (A.ppm.length) C('tests', 'PPM procedures may be performed only by a physician, midlevel practitioner or dentist, during the patient visit.');
    if (A.nw.length) C('tests', 'Confirm each test system’s complexity in the FDA CLIA database; complexity follows the exact test system, not the analyte.');

    // Certificate
    if (A.cert === 'accreditation' && !st.cert.aos.length) B('tests', 'Choose the accreditation organization for a Certificate of Accreditation.');
    if (A.cert === 'accreditation') C('tests', 'Send proof of accreditation (or of your application) within 11 months of receiving the Certificate of Registration.');

    // Personnel
    const D = st.people.filter(p => p.roles.LD);
    if (D.length !== 1) B('people', D.length ? 'Only one person can be the laboratory director.' : 'Add the laboratory director.');
    st.people.forEach((p, i) => {
      const anyRole = Object.values(p.roles).some(Boolean) || p.tc.length || p.ts.length;
      if (!anyRole) B('people', 'Person ' + (i + 1) + ' has no position checked.');
      if (anyRole && (!p.last.trim() || !p.first.trim())) B('people', 'Enter the first and last name of ' + (p.roles.LD ? 'the laboratory director' : 'person ' + (i + 1)) + '.');
      if (p.roles.TC && !p.tc.length) B('people', personName(p) + ': choose the specialties covered as technical consultant.');
      if (p.roles.TS && !p.ts.length) B('people', personName(p) + ': choose the specialties covered as technical supervisor.');
    });
    const ld = D[0];
    if (ld) {
      if (digits(ld.phone).length !== 10) B('people', 'Enter the laboratory director phone number (10 digits).');
      if (A.cert !== 'waiver') {
        if (!ld.degree) B('people', 'Choose the laboratory director’s highest qualification.');
        if (A.level === 'H' && ['MS', 'BS', 'AS', 'OTH'].includes(ld.degree)) B('people', 'A high-complexity laboratory director needs an MD/DO/DPM or a doctoral degree with board certification (42 CFR 493.1443).');
        if (A.level === 'M' && ['AS', 'OTH'].includes(ld.degree)) B('people', 'A moderate-complexity laboratory director needs at least a bachelor’s degree plus the required training and experience (42 CFR 493.1405).');
        if (A.level === 'M' && ['MS', 'BS'].includes(ld.degree)) C('people', 'Check that the director’s lab training, experience and supervisory experience meet 42 CFR 493.1405.');
        if (A.level === 'P' && !['MDP', 'MD'].includes(ld.degree)) C('people', 'A PPM director must be a physician, midlevel practitioner or dentist (42 CFR 493.1355).');
        C('people', 'Send proof of the director’s qualifications with the form: license, diploma or transcripts, and experience.');
        const n = st.ldOther === 'yes' ? st.otherLabs.filter(o => o.clia || o.name).length : 0;
        if (n > 4) B('people', 'The director already directs ' + n + ' other labs. For PPM, Compliance or Accreditation certificates, one person may direct no more than five labs in total.');
      }
      if (!st.ldOther) B('people', 'Answer whether the director also directs other separately certified labs (CMS-116 section 10).');
      if (st.ldOther === 'yes') {
        const ol = st.otherLabs.filter(o => o.clia || o.name);
        if (!ol.length) B('people', 'List the other labs the director directs, with their CLIA numbers.');
        ol.forEach((o, j) => { if (!parseClia(o.clia)) B('people', 'Other lab ' + (j + 1) + ': enter its CLIA number in the format 45D1234567.'); if (!String(o.name || '').trim()) B('people', 'Other lab ' + (j + 1) + ': enter the laboratory name.'); });
      }
      if (A.level === 'H') C('people', 'The director must be on site at least once every six months, with at least four months between visits.');
    }
    if (A.nw.length) {
      const has = r => st.people.some(p => p.roles[r]);
      if (!has('CC')) B('people', 'Add a clinical consultant.');
      if (!has('TP')) B('people', 'Add at least one testing person.');
      if (A.high.length && !has('GS')) B('people', 'High-complexity testing needs a general supervisor.');
      const ts = new Set(), tc = new Set();
      st.people.forEach(p => { if (p.roles.TS) p.ts.forEach(n => ts.add(+n)); if (p.roles.TC) p.tc.forEach(n => tc.add(+n)); });
      A.need.H.forEach(n => { if (!ts.has(n)) B('people', 'Assign a technical supervisor for ' + SPECS_209[n] + ' (high complexity).'); });
      A.need.M.forEach(n => { if (!tc.has(n) && !ts.has(n)) B('people', 'Assign a technical consultant for ' + SPECS_209[n] + ' (moderate complexity).'); });
      if (A.hasCytology) {
        if (!has('CTGS')) B('people', 'Cytology needs a cytology general supervisor.');
        if (!has('CT')) B('people', 'Cytology needs at least one cytotechnologist.');
      }
      if (A.high.length) st.people.forEach(p => { if (p.roles.TS && p.level !== 'H') C('people', personName(p) + ' is a technical supervisor but marked as qualified for moderate complexity only.'); });
      C('people', 'Keep personnel files (degrees, licenses, training, competency) ready. Surveyors check them against the CMS-209.');
    } else if (A.ppm.length && !st.people.some(p => p.roles.TP || p.roles.LD)) B('people', 'Add the practitioners who perform PPM procedures.');

    return out;
  }

  /* ---------- CMS-209 rows ---------- */
  function rows209(st) {
    const order = ['LD', 'CC', 'TC', 'TS', 'GS', 'CTGS', 'CT', 'TP'];
    const rows = [];
    order.forEach(r => st.people.forEach(p => {
      if (!p.roles[r]) return;
      const name = [p.last.trim(), p.first.trim()].filter(Boolean).join(', ') + (p.mi ? ' ' + p.mi.trim().replace(/\.$/, '') : '');
      const nm = { name, last: p.last.trim(), first: p.first.trim(), mi: (p.mi || '').trim().replace(/\.$/, '') };
      if (r === 'TC') [...p.tc].sort((a, b) => a - b).forEach(n => rows.push({ ...nm, pos: 'TC', spec: String(n), mh: 'M' }));
      else if (r === 'TS') [...p.ts].sort((a, b) => a - b).forEach(n => rows.push({ ...nm, pos: 'TS', spec: String(n), mh: 'H' }));
      else rows.push({ ...nm, pos: r, spec: '', mh: r === 'GS' ? 'H' : (p.level || '') });
    }));
    return rows;
  }

  /* ---------- PDF helpers ---------- */
  function cleanText(s) {
    s = String(s == null ? '' : s).replace(/[\r\n\t]+/g, ' ');
    let out = '';
    for (const ch of s) {
      const c = ch.codePointAt(0);
      if ((c >= 32 && c <= 126) || (c >= 160 && c <= 255) || '‘’“”–—•…€'.includes(ch)) out += ch;
      else {
        const base = ch.normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
        out += /^[\x20-\x7e]+$/.test(base) ? base : '?';
      }
    }
    return out.trim();
  }

  function makeFiller(PDFLib, doc) {
    const form = doc.getForm();
    const { PDFName, PDFDict } = PDFLib;
    const missing = [];
    const ctx = doc.context;
    function text(name, val) {
      let f; try { f = form.getTextField(name); } catch (e) { missing.push(name); return; }
      let v = cleanText(val);
      const max = f.getMaxLength();
      if (max && v.length > max) v = v.slice(0, max);
      f.setText(v || undefined);
    }
    // vector mark for a checked box: dot for circle-style boxes, check mark otherwise
    function markWidget(w, onName) {
      const r = w.getRectangle(), wd = r.width, ht = r.height;
      let style = '4';
      try { const mk = w.dict.lookup(PDFName.of('MK')); const ca = mk && mk.lookup(PDFName.of('CA')); if (ca) style = ca.decodeText ? ca.decodeText() : String(ca.value || ca).replace(/[()]/g, ''); } catch (e) {}
      let ops;
      const cx = wd / 2, cy = ht / 2;
      if (style === 'l') {
        const rr = Math.min(wd, ht) * 0.28, k = rr * 0.5523;
        ops = `q 0 g ${cx + rr} ${cy} m ${cx + rr} ${cy + k} ${cx + k} ${cy + rr} ${cx} ${cy + rr} c ${cx - k} ${cy + rr} ${cx - rr} ${cy + k} ${cx - rr} ${cy} c ${cx - rr} ${cy - k} ${cx - k} ${cy - rr} ${cx} ${cy - rr} c ${cx + k} ${cy - rr} ${cx + rr} ${cy - k} ${cx + rr} ${cy} c f Q`;
      } else {
        const s = Math.min(wd, ht) * 0.7, x0 = cx - s / 2, y0 = cy - s / 2, lw = Math.max(1, s * 0.12);
        ops = `q 0 G ${lw} w 1 J 1 j ${x0 + s * 0.12} ${y0 + s * 0.5} m ${x0 + s * 0.4} ${y0 + s * 0.18} l ${x0 + s * 0.9} ${y0 + s * 0.85} l S Q`;
      }
      const on = ctx.register(ctx.flateStream ? ctx.stream(ops, { Type: 'XObject', Subtype: 'Form', BBox: [0, 0, wd, ht] }) : ctx.stream(ops, { Type: 'XObject', Subtype: 'Form', BBox: [0, 0, wd, ht] }));
      const off = ctx.register(ctx.stream('', { Type: 'XObject', Subtype: 'Form', BBox: [0, 0, wd, ht] }));
      const nd = ctx.obj({}); nd.set(PDFName.of(onName), on); nd.set(PDFName.of('Off'), off);
      const ap = ctx.obj({}); ap.set(PDFName.of('N'), nd);
      w.dict.set(PDFName.of('AP'), ap);
      w.dict.set(PDFName.of('AS'), PDFName.of(onName));
    }
    function check(name, on = true) {
      if (!on) return;
      let f; try { f = form.getCheckBox(name); } catch (e) { missing.push(name); return; }
      f.check();
      f.acroField.getWidgets().forEach(w => {
        let onv = w.getOnValue && w.getOnValue();
        const nm = onv ? (onv.decodeText ? onv.decodeText() : onv.toString().replace(/^\//, '')) : 'Yes';
        markWidget(w, nm);
      });
    }
    return { form, text, check, missing };
  }

  async function attachPages(PDFLib, doc, title, sections) {
    // sections: [{heading, cols:[{label,w}], rows:[[...]]}] — cells wrap, nothing is cut off
    const font = await doc.embedFont(PDFLib.StandardFonts.Helvetica);
    const bold = await doc.embedFont(PDFLib.StandardFonts.HelveticaBold);
    const W = 612, H = 792, M = 40, SZ = 9, LH = 11;
    const grey = PDFLib.rgb(0.55, 0.55, 0.55);
    let page, y, n = 0;
    const wrap = (s, w) => {
      const words = cleanText(s).split(/\s+/).filter(Boolean), lines = [];
      let cur = '';
      words.forEach(wd => {
        while (font.widthOfTextAtSize(wd, SZ) > w) { // break a very long word
          let k = wd.length; while (k > 1 && font.widthOfTextAtSize(wd.slice(0, k), SZ) > w) k--;
          if (cur) { lines.push(cur); cur = ''; } lines.push(wd.slice(0, k)); wd = wd.slice(k);
        }
        const t = cur ? cur + ' ' + wd : wd;
        if (font.widthOfTextAtSize(t, SZ) <= w) cur = t; else { if (cur) lines.push(cur); cur = wd; }
      });
      if (cur) lines.push(cur);
      return lines.length ? lines : [''];
    };
    const newPage = () => {
      page = doc.addPage([W, H]); n++; y = H - M;
      page.drawText(cleanText(title), { x: M, y, size: 11, font: bold }); y -= 16;
      page.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 0.6 }); y -= 18;
    };
    newPage();
    sections.forEach(sec => {
      if (y < 120) newPage();
      page.drawText(cleanText(sec.heading), { x: M, y, size: 10, font: bold }); y -= 16;
      const head = () => {
        let x = M; sec.cols.forEach(c => { page.drawText(c.label, { x: x + 3, y, size: 8, font: bold }); x += c.w; }); y -= 5;
        page.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 0.4 }); y -= 12;
      };
      head();
      sec.rows.forEach(r => {
        const cells = r.map((v, i) => wrap(v, sec.cols[i].w - 6));
        const h = Math.max(...cells.map(c => c.length));
        if (y - (h - 1) * LH < M + 20) { newPage(); page.drawText(cleanText(sec.heading) + ' (continued)', { x: M, y, size: 10, font: bold }); y -= 16; head(); }
        let x = M;
        cells.forEach((lines, i) => { lines.forEach((ln, j) => page.drawText(ln, { x: x + 3, y: y - j * LH, size: SZ, font })); x += sec.cols[i].w; });
        y -= (h - 1) * LH + 5; page.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 0.2, color: grey }); y -= 12;
      });
      y -= 14;
    });
    return n;
  }

  function loadForm(PDFLib, bytes) {
    return PDFLib.PDFDocument.load(bytes).then(doc => {
      // the CMS originals are linearized; drop the stale linearization dictionary so viewers do not see a broken xref
      const L = PDFLib.PDFName.of('Linearized');
      doc.context.enumerateIndirectObjects().forEach(([ref, obj]) => { if (obj instanceof PDFLib.PDFDict && obj.has(L)) doc.context.delete(ref); });
      return doc;
    });
  }

  /* ---------- Fill CMS-116 ---------- */
  async function fill116(PDFLib, bytes, st) {
    const doc = await loadForm(PDFLib, bytes);
    const { text, check, missing } = makeFiller(PDFLib, doc);
    const A = analyze(st), L = st.lab, ap = st.app, intl = st.region === 'INTL';
    const ld = director(st);

    // 1. General information
    check('CheckBox1-1', ap.type === 'initial');
    check('CheckBox1-2', ap.type === 'survey');
    check('CheckBox1-3', ap.type === 'certtype');
    check('CheckBox1-4', ap.type === 'director');
    check('CheckBox1-5', ap.type === 'other');
    if (ap.type === 'other') text('1-2', ap.otherText);
    if (ap.type === 'initial') text('1-1', isoToMDY(ap.startDate));
    else {
      text('1-3', isoToMDY(ap.effDate));
      const c = parseClia(ap.clia); if (c) { text('1-4-1', c[0]); text('1-4-2', c[1]); }
    }
    text('1-5', L.name);
    text('1-6', digits(L.tin));
    text('1-7', L.email1.trim()); text('1-8', L.email2.trim()); text('1-9', L.email3.trim()); text('1-10', L.feeEmail.trim());
    text('1-11', digits(L.phone)); text('1-12', digits(L.fax));
    text('1-13', L.addr1);
    text('1-14', intl ? [L.addr2, L.country].filter(s => s.trim()).join(', ') : L.addr2);
    text('1-15', L.city);
    if (!intl) { text('1-16', L.state); const z = digits(L.zip); text('1-17-1', z.slice(0, 5)); text('1-17-2', z.slice(5, 9)); }
    if (ld) { text('1-18', personName(ld)); text('1-19', digits(ld.phone)); }
    text('1-20', L.ownerName); text('1-21', digits(L.ownerPhone));

    // 2. Certificate
    check({ waiver: 'CheckBox2-2-1', ppm: 'CheckBox2-2-2', compliance: 'CheckBox2-2-3', accreditation: 'CheckBox2-2-4' }[A.cert]);
    if (A.cert === 'accreditation') AOS.forEach(([k, , f]) => check(f, st.cert.aos.includes(k)));

    // 3. Type of laboratory
    if (L.type) check('CheckBox2-3-' + (+L.type));
    if (L.type === '22') text('2-3-1', L.typeOther);
    if (L.type === '29') text('2-3-2', L.typeOther);
    check('CheckBox2-3-30-1', L.cmsCert === 'yes'); check('CheckBox2-3-30-2', L.cmsCert === 'no');
    if (L.cmsCert === 'yes') L.ccns.slice(0, 3).forEach((c, i) => text('2-3-3-' + (i + 1), c));

    // 4. Hours
    if (L.h247) check('Check here if testing 247');
    else DAYS.forEach((d, i) => { text(`2-4-${i + 1}-1`, L.hours[d].from); text(`2-4-${i + 1}-2`, L.hours[d].to); });

    // 5. Multiple sites
    const att = [];
    check('CheckBox3-5-1', L.multi !== 'yes'); check('CheckBox3-5-2', L.multi === 'yes');
    if (L.multi === 'yes') {
      check('CheckBox3-5-3-1', L.multiType === 'mobile');
      check('CheckBox3-5-3-2', L.multiType === 'publichealth');
      check('CheckBox3-5-3-3', L.multiType === 'hospital');
      if (L.multiType === 'publichealth') text('3-5-1', String(num(L.multiCount) || ''));
      if (L.multiType === 'hospital') text('3-5-2', String(num(L.multiCount) || ''));
      L.sites.slice(0, 2).forEach((s, i) => {
        const p = `3-5-${i + 1}-`;
        text(p + '1', s.name); text(p + '2', s.addr); text(p + '3', s.city); text(p + '4', s.state);
        const z = digits(s.zip); text(p + '5-1', z.slice(0, 5)); text(p + '5-2', z.slice(5, 9));
        text(p + '6', digits(s.phone)); text(p + '7', s.tests);
      });
      if (L.sites.length > 2) {
        check('Check here and attach the additional information using the same format');
        att.push({ heading: 'Section 5. Multiple sites (continued)', cols: [{ label: 'Name / department', w: 150 }, { label: 'Address / location', w: 160 }, { label: 'Phone', w: 72 }, { label: 'Tests / specialty / subspecialty', w: 150 }],
          rows: L.sites.slice(2).map(s => [s.name, [s.addr, s.city, s.state, s.zip].filter(Boolean).join(', '), s.phone, s.tests]) });
      }
    }

    // 6. Waived testing
    const w = A.waived;
    w.slice(0, 13).forEach((x, i) => { text(`4-6-${i + 1}-1`, x.a); text(`4-6-${i + 1}-2`, x.name); text(`4-6-${i + 1}-3`, x.mfr); });
    if (w.length) text('4-6-14', fmtN(A.vol.waived)); else check('CheckBox4-6-1');
    if (w.length > 13) {
      check('CheckBox4-6-2');
      att.push({ heading: 'Section 6. Waived testing to be performed (continued)', cols: [{ label: 'Analyte/Test', w: 190 }, { label: 'Test name', w: 190 }, { label: 'Manufacturer', w: 152 }],
        rows: w.slice(13).map(x => [x.a, x.name, x.mfr]) });
    }

    // 7. PPM
    if (A.cert !== 'waiver') {
      if (A.ppm.length) {
        PPM.forEach((p, i) => check('CheckBox4-7-' + (i + 1), A.ppm.some(x => x.ppm === p.id)));
        text('4-7-1', fmtN(A.vol.ppm));
      } else check('CheckBox4-7-10');
    }

    // 8. Non-waived
    if (A.cert === 'compliance' || A.cert === 'accreditation') {
      const nw = A.nw;
      nw.slice(0, 6).forEach((x, i) => { text(`5-${i + 1}-1`, x.a); text(`5-${i + 1}-2`, x.name); text(`5-${i + 1}-3`, x.mfr); text(`5-${i + 1}-4`, x.cx); });
      if (nw.length > 6) {
        check('CheckBox5');
        att.push({ heading: 'Section 8. Non-waived testing to be performed (continued)', cols: [{ label: 'Analyte/Test', w: 175 }, { label: 'Test name', w: 165 }, { label: 'Manufacturer', w: 150 }, { label: 'M or H', w: 42 }],
          rows: nw.slice(6).map(x => [x.a, x.name, x.mfr, x.cx]) });
      }
      Object.entries(A.vol.groups).forEach(([g, v]) => text(S8_GROUP_VOL[g], fmtN(v)));
      Object.keys(A.vol.specs).forEach(k => {
        const [cb, ao] = S8_BOX[k]; check(cb);
        if (A.cert === 'accreditation') text(ao, st.cert.specAO[k] || st.cert.aos[0] || '');
      });
      text('5-7-10', fmtN(A.vol.total8));
    }

    // 9. Control
    const ct = st.control;
    if (ct.type) check('CheckBox6-9-' + (+ct.type));
    if (ct.type === '03') text('6-9-1', ct.other);
    if (ct.type === '09') text('6-9-2', ct.other);
    check('CheckBox6-10-1', ct.foreign === 'yes'); check('CheckBox6-10-2', ct.foreign === 'no');
    if (ct.foreign === 'yes') text('6-9-3', ct.country);

    // 10. Director affiliation
    const ol = st.ldOther === 'yes' ? st.otherLabs.filter(o => o.clia || o.name) : [];
    ol.slice(0, 5).forEach((o, i) => { text(`6-10-${i + 1}-1`, o.clia); text(`6-10-${i + 1}-2`, o.name); });
    if (ol.length > 5) att.push({ heading: 'Section 10. Director affiliation with other laboratories (continued)', cols: [{ label: 'CLIA number', w: 140 }, { label: 'Name of laboratory', w: 392 }], rows: ol.slice(5).map(o => [o.clia, o.name]) });

    // Signature block: printed name only; the director or owner signs and dates
    text('6-11', st.signer === 'owner' ? L.ownerName : (ld ? [ld.first, ld.mi, ld.last].filter(Boolean).join(' ') : ''));

    let attachCount = 0;
    if (att.length) attachCount = await attachPages(PDFLib, doc, 'Attachment to Form CMS-116 (04/2026) — ' + L.name, att);
    doc.setTitle('Form CMS-116 (04/2026) — ' + cleanText(L.name));
    const out = await doc.save();
    return { bytes: out, missing, attachCount };
  }

  /* ---------- Fill CMS-209 ---------- */
  async function prep209(PDFLib, bytes) {
    const doc = await loadForm(PDFLib, bytes);
    doc._zgFont = await doc.embedFont(PDFLib.StandardFonts.Helvetica);
    return doc;
  }
  function fill209Page(PDFLib, doc, st, rows, contNote) {
    const { text, check, missing } = makeFiller(PDFLib, doc);
    const L = st.lab, intl = st.region === 'INTL', ld = director(st);
    const HV = PDFLib.StandardFonts && doc._zgFont;
    // the name field sits under printed LAST NAME / FIRST NAME / MI headings: pad with spaces so the parts line up
    function nameCols(field, r) {
      let f; try { f = doc.getForm().getTextField(field); } catch (e) { missing.push(field); return; }
      const sz = 10; f.setFontSize(sz);
      const w = s => HV.widthOfTextAtSize(s, sz), sp = w(' ');
      const pad = (s, target) => { s = cleanText(s); const k = Math.max(1, Math.round((target - w(s)) / sp)); return s + ' '.repeat(k); };
      f.setText(pad(r.last, 87) + (r.mi ? pad(r.first, 94) + cleanText(r.mi) : cleanText(r.first)));
    }
    text('1 LABORATORY NAME', L.name);
    const c = parseClia(st.app.clia); text('2 CLIA IDENTIFICATION NUMBER', st.app.type !== 'initial' && c ? c[0] + 'D' + c[1] : '');
    text('3 LABORATORY ADDRESS NUMBER AND STREET', [L.addr1, L.addr2].filter(s => s.trim()).join(', '));
    text('CITY', L.city);
    text('STATE', intl ? L.country : L.state);
    text('ZIP CODE', intl ? '' : digits(L.zip).slice(0, 5));
    rows.forEach((r, i) => {
      const n = i + 1;
      nameCols('EMPLOYEE NAMES ' + n, r);
      const box = { LD: n === 1 ? 'LD row1' : `LD1 row${n}`, CC: `CC1  row${n}`, GS: n === 7 ? 'CG1 row7' : `GS1 row${n}`, TP: `TP1 row${n}`, CTGS: `CT/GS1  row${n}`, CT: `CT1  row${n}` };
      if (r.pos === 'TC') text(`TC1  row${n}`, r.spec);
      else if (r.pos === 'TS') text(`TS1  row${n}`, r.spec);
      else check(box[r.pos]);
      text(`M OR H Row${n}`, r.mh);
    });
    if (contNote) check('Check Box6');
    if (ld) text('Printed name of laboratory director', [ld.first, ld.mi, ld.last].filter(Boolean).join(' '));
    return missing;
  }

  async function fill209(PDFLib, bytes, st) {
    const rows = rows209(st);
    const chunks = []; for (let i = 0; i < Math.max(rows.length, 1); i += 14) chunks.push(rows.slice(i, i + 14));
    const doc = await prep209(PDFLib, bytes);
    const missing = fill209Page(PDFLib, doc, st, chunks[0], chunks.length > 1);
    if (chunks.length > 1) {
      const font = doc._zgFont;
      const total = chunks.length;
      const p0 = doc.getPage(0);
      p0.drawText('1', { x: 540, y: 26.5, size: 8, font }); p0.drawText(String(total), { x: 567, y: 26.5, size: 8, font });
      for (let k = 1; k < chunks.length; k++) {
        const cdoc = await prep209(PDFLib, bytes);
        fill209Page(PDFLib, cdoc, st, chunks[k], true);
        cdoc.getForm().flatten();
        const [pg] = await doc.copyPages(cdoc, [0]);
        doc.insertPage(k, pg);
        pg.drawText(String(k + 1), { x: 540, y: 26.5, size: 8, font }); pg.drawText(String(total), { x: 567, y: 26.5, size: 8, font });
      }
    }
    doc.setTitle('Form CMS-209 — ' + cleanText(st.lab.name));
    return { bytes: await doc.save(), missing, rows: rows.length, pages: chunks.length };
  }

  /* ---------- Summary text ---------- */
  function summary(st) {
    const A = analyze(st), L = st.lab, ld = director(st), lines = [];
    lines.push('CLIA application summary — ' + (L.name || 'Unnamed lab'));
    lines.push('Certificate: ' + CERT_NAME[A.cert] + (A.cert === 'accreditation' ? ' (' + st.cert.aos.join(', ') + ')' : ''));
    lines.push('Address: ' + [L.addr1, L.addr2, L.city, st.region === 'INTL' ? L.country : L.state + ' ' + L.zip].filter(s => String(s).trim()).join(', '));
    lines.push('Director: ' + (ld ? personName(ld) : '—') + ' · Owner: ' + (L.ownerName || '—'));
    lines.push('Waived tests: ' + A.waived.length + ' (annual volume ' + fmtN(A.vol.waived) + ')');
    if (A.ppm.length) lines.push('PPM procedures: ' + A.ppm.length + ' (annual volume ' + fmtN(A.vol.ppm) + ')');
    if (A.nw.length) {
      lines.push('Non-waived tests: ' + A.nw.length + ' (' + A.mod.length + ' moderate, ' + A.high.length + ' high)');
      Object.keys(A.vol.specs).sort().forEach(k => lines.push('  ' + k + ' ' + (SPEC[k] ? SPEC[k].name.replace(/ — .*/, '') : '') + ': ' + fmtN(A.vol.specs[k])));
      lines.push('  Total section 8 volume: ' + fmtN(A.vol.total8));
    }
    lines.push('Personnel (CMS-209 lines): ' + rows209(st).length);
    return lines.join('\n');
  }

  return { SPECS, SPEC, SPECS_209, PPM, CATALOG, PANELS, LAB_TYPES, CONTROL, AOS, DAYS, STATES, DEGREES, ROLE_LABEL, CERT_NAME,
    blankState, analyze, validate, time12, rows209, fill116, fill209, summary, digits, num, fmtN, personName, parseClia, director };
});

/* Zilgene CLIA wizard — interface. Needs ZGCore (core.js). pdf-lib is loaded on demand. */
(function () {
  'use strict';
  const Z = window.ZGCore;
  const root = document.getElementById('zgw');
  if (!root || !Z) return;

  const CFG = {
    cms116: root.dataset.cms116 || 'cms116.pdf',
    cms209: root.dataset.cms209 || 'cms209.pdf',
    pdflib: 'https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js',
    expertUrl: root.dataset.expertUrl || '',
    contactUrl: root.dataset.contactUrl || '',
  };
  const KEY = 'zgClia.v2';
  const STEPS = [['start', 'Start'], ['lab', 'Laboratory'], ['owner', 'Owner & control'], ['tests', 'Test menu'], ['people', 'Personnel'], ['review', 'Review & forms']];

  /* ---------- state ---------- */
  let st, step = 'start', q = '', panel = { i: '', name: '', mfr: '', cx: '', vol: '' }, busy = '', note = '', blobs = {};
  function load() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    const hot = window.claude && window.claude.hot && window.claude.hot.data;
    if (hot && hot.st) saved = hot;
    const base = Z.blankState();
    if (saved && saved.st && saved.st.v === 2) { st = merge(base, saved.st); step = saved.step || 'start'; }
    else st = base;
  }
  function merge(a, b) { // keep new defaults, take saved values
    if (Array.isArray(b)) return b;
    if (b && typeof b === 'object') { const o = Object.assign({}, a); Object.keys(b).forEach(k => o[k] = (a && a[k] && typeof a[k] === 'object' && !Array.isArray(a[k])) ? merge(a[k], b[k]) : b[k]); return o; }
    return b === undefined ? a : b;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify({ st, step })); } catch (e) {}
  }
  try { window.claude && window.claude.hot && window.claude.hot.snapshot(() => ({ st, step })); } catch (e) {}

  /* ---------- helpers ---------- */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const getPath = (o, p) => p.split('.').reduce((x, k) => x == null ? x : x[k], o);
  function setPath(o, p, v) { const ks = p.split('.'); const last = ks.pop(); const t = ks.reduce((x, k) => x[k], o); t[last] = v; }
  const uid = () => Math.random().toString(36).slice(2, 9);
  const inp = (k, label, o = {}) => {
    const v = getPath(st, k);
    const id = 'zg-' + k.replace(/\W/g, '-');
    return `<label class="f ${o.cls || ''}" for="${id}"><span>${esc(label)}${o.opt ? ' <em>optional</em>' : ''}</span>
      <input id="${id}" data-k="${esc(k)}" type="${o.type || 'text'}" value="${esc(v)}" ${o.ph ? `placeholder="${esc(o.ph)}"` : ''} ${o.ac ? `autocomplete="${o.ac}"` : ''} ${o.im ? `inputmode="${o.im}"` : ''} ${o.max ? `maxlength="${o.max}"` : ''}>
      ${o.hint ? `<small>${esc(o.hint)}</small>` : ''}</label>`;
  };
  const sel = (k, label, opts, o = {}) => {
    const v = getPath(st, k), id = 'zg-' + k.replace(/\W/g, '-');
    return `<label class="f ${o.cls || ''}" for="${id}"><span>${esc(label)}</span><select id="${id}" data-k="${esc(k)}" ${o.r ? 'data-r' : ''}>
      <option value="">Choose…</option>${opts.map(([val, t]) => `<option value="${esc(val)}" ${String(v) === String(val) ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
  };
  const radios = (k, opts, o = {}) => `<div class="seg" role="radiogroup">${opts.map(([val, t, sub]) => {
    const id = 'zg-' + k.replace(/\W/g, '-') + '-' + val;
    return `<label class="opt" for="${id}"><input type="radio" id="${id}" name="${esc(k)}" data-k="${esc(k)}" value="${esc(val)}" ${String(getPath(st, k)) === String(val) ? 'checked' : ''} ${o.r ? 'data-r' : ''}><span><b>${esc(t)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span></label>`;
  }).join('')}</div>`;
  const chk = (k, label, o = {}) => { const id = 'zg-' + k.replace(/\W/g, '-'); return `<label class="ck" for="${id}"><input type="checkbox" id="${id}" data-k="${esc(k)}" ${getPath(st, k) ? 'checked' : ''} ${o.r ? 'data-r' : ''}><span>${esc(label)}</span></label>`; };

  const TIMES = (() => { const a = []; for (let m = 0; m < 1440; m += 30) a.push(String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0')); return a; })();
  const timeSel = (k, label, day) => {
    const v = getPath(st, k) || '', id = 'zg-' + k.replace(/\W/g, '-'), isTo = /\.to$/.test(k);
    const list = TIMES.concat(isTo ? ['24:00'] : []);
    if (v && !list.includes(v)) list.push(v), list.sort();
    return `<label class="f" for="${id}"><span>${label}</span><select id="${id}" data-k="${esc(k)}" aria-label="${esc(day + ' ' + label)}">
      <option value="">Closed</option>${list.map(t => `<option value="${t}" ${t === v ? 'selected' : ''}>${Z.time12(t)}${t === '24:00' ? '' : ' (' + t + ')'}</option>`).join('')}</select></label>`;
  };

  /* ---------- steps ---------- */
  function vStart() {
    const ap = st.app, intl = st.region === 'INTL';
    return `<h3>Where is the laboratory?</h3>
    ${radios('region', [['US', 'In the United States', '50 states, DC and US territories. You file with your State Agency.'], ['INTL', 'Outside the United States', 'Testing specimens referred from the US. You file with CMS directly.']], { r: 1 })}
    <h3>What are you applying for?</h3>
    ${radios('app.type', [['initial', 'Initial application', 'New laboratory'], ['survey', 'Survey', ''], ['certtype', 'Change in certificate type', ''], ['director', 'Change in laboratory director', ''], ['other', 'Other change', '']], { r: 1 })}
    <div class="grid">
      ${ap.type === 'initial' ? inp('app.startDate', 'Anticipated start date of testing', { type: 'date', hint: 'The form’s “Effective date” is only for changes to an existing certificate, so it stays blank on an initial application.' })
        : inp('app.clia', 'Current CLIA number', { ph: '45D1234567', max: 12 }) + inp('app.effDate', 'Effective date of the change', { type: 'date', hint: 'Goes in the “Effective date” box in section 1.' })}
      ${ap.type === 'other' ? inp('app.otherText', 'Describe the change', { cls: 'wide' }) : ''}
    </div>
    <div class="callout"><b>Have ready:</b> your list of tests with kit or instrument and manufacturer, estimated annual volumes, the owner's details, and the name and qualifications of everyone on the CMS-209: director, consultants, supervisors and testing staff. ${intl ? 'International laboratories coordinate with CMS directly rather than a State Agency.' : ''}</div>`;
  }

  function vLab() {
    const L = st.lab, intl = st.region === 'INTL';
    const types = Z.LAB_TYPES.map((t, i) => [String(i + 1), String(i + 1).padStart(2, '0') + ' ' + t]);
    const star = L.type && Z.LAB_TYPES[+L.type - 1].endsWith('*');
    return `<h3>Facility</h3><div class="grid">
      ${inp('lab.name', 'Facility name', { cls: 'wide', ac: 'organization' })}
      ${intl ? '' : inp('lab.tin', 'Federal Tax ID (TIN)', { ph: '12-3456789', im: 'numeric', max: 10 })}
      ${inp('lab.phone', 'Phone', { ph: '(210) 555-0142', im: 'tel', ac: 'tel' })}
      ${inp('lab.fax', 'Fax', { opt: 1, im: 'tel' })}
      ${inp('lab.email1', 'Email address 1', { type: 'email', ac: 'email' })}
      ${inp('lab.email2', 'Email address 2', { type: 'email', opt: 1 })}
      ${inp('lab.email3', 'Email address 3', { type: 'email', opt: 1 })}
      ${inp('lab.feeEmail', 'Email for CLIA fee coupons', { type: 'email', opt: 1 })}
    </div>
    <h3>Physical location</h3><div class="grid">
      ${inp('lab.addr1', 'Street address (no P.O. boxes)', { cls: 'wide', ac: 'address-line1' })}
      ${inp('lab.addr2', 'Building, floor, suite', { cls: 'wide', opt: 1, ac: 'address-line2' })}
      ${inp('lab.city', 'City', { ac: 'address-level2' })}
      ${intl ? inp('lab.country', 'Country', { ac: 'country-name' }) : sel('lab.state', 'State', Z.STATES.map(s => [s, s])) + inp('lab.zip', 'ZIP code', { im: 'numeric', ph: '78229 or 78229-1234', max: 10 })}
    </div>
    <h3>Type of laboratory</h3><div class="grid">
      ${sel('lab.type', 'The one that best describes the facility', types, { cls: 'wide', r: 1 })}
      ${L.type === '22' || L.type === '29' ? inp('lab.typeOther', 'Specify', { cls: 'wide' }) : ''}
    </div>
    <p class="q">Is the laboratory inside a CMS-certified health care facility?${star ? ' <span class="tag">This facility type usually is.</span>' : ''}</p>
    ${radios('lab.cmsCert', [['yes', 'Yes'], ['no', 'No']], { r: 1 })}
    ${L.cmsCert === 'yes' ? `<div class="grid three">${[0, 1, 2].map(i => inp('lab.ccns.' + i, 'CCN ' + (i + 1), { opt: i > 0, max: 10 })).join('')}</div>` : ''}
    <h3>Hours of testing</h3>
    ${chk('lab.h247', 'Testing runs 24 hours a day, 7 days a week', { r: 1 })}
    ${L.h247 ? '' : `<p class="small">Leave a day on “Closed” if no testing is done that day.</p><div class="hours">${Z.DAYS.map(d => `<div class="hr"><b>${d}</b>${timeSel('lab.hours.' + d + '.from', 'From', d)}${timeSel('lab.hours.' + d + '.to', 'To', d)}</div>`).join('')}
      <div class="row"><button type="button" class="link" data-act="copyMon">Copy Monday's hours to Tuesday–Friday</button><button type="button" class="link" data-act="copyMonAll">Copy Monday's hours to every day</button><button type="button" class="link" data-act="clearHours">Clear all</button></div></div>`}
    <h3>Multiple sites</h3>
    <p class="q">Is this one certificate covering several testing locations?</p>
    ${radios('lab.multi', [['no', 'No, one location'], ['yes', 'Yes, under a CLIA exception']], { r: 1 })}
    ${L.multi === 'yes' ? vSites() : ''}`;
  }

  function vSites() {
    const L = st.lab;
    return `${radios('lab.multiType', [['mobile', 'Mobile or temporary testing sites', 'Not at a fixed location; list temporary sites and VINs.'], ['publichealth', 'Limited public health testing', 'Not-for-profit or government, up to 15 moderate or waived tests.'], ['hospital', 'Hospital laboratories on one campus', 'Contiguous buildings, common direction.']], { r: 1 })}
    ${L.multiType && L.multiType !== 'mobile' ? `<div class="grid">${inp('lab.multiCount', 'Number of sites under this certificate', { im: 'numeric' })}</div>` : ''}
    ${L.sites.map((s, i) => `<fieldset class="card"><legend>Site ${i + 1}</legend><div class="grid">
      ${inp(`lab.sites.${i}.name`, L.multiType === 'hospital' ? 'Laboratory or department' : 'Site name or vehicle (VIN)', { cls: 'wide' })}
      ${inp(`lab.sites.${i}.addr`, 'Address or location in hospital', { cls: 'wide' })}
      ${inp(`lab.sites.${i}.city`, 'City')}${inp(`lab.sites.${i}.state`, 'State', { max: 2 })}${inp(`lab.sites.${i}.zip`, 'ZIP', { im: 'numeric' })}${inp(`lab.sites.${i}.phone`, 'Phone', { im: 'tel' })}
      ${inp(`lab.sites.${i}.tests`, 'Tests performed / specialty / subspecialty', { cls: 'wide' })}
    </div><button type="button" class="link danger" data-act="delSite" data-i="${i}">Remove site</button></fieldset>`).join('')}
    <button type="button" class="btn ghost" data-act="addSite">Add a site</button>`;
  }

  function vOwner() {
    const c = st.control;
    return `<h3>Owner</h3><div class="grid">
      ${inp('lab.ownerName', 'Name of owner', { cls: 'wide', hint: 'Person or entity that owns any interest in the lab (publicly traded shares excepted).' })}
      ${inp('lab.ownerPhone', 'Owner phone', { im: 'tel' })}
    </div>
    <h3>Type of control</h3><div class="grid">${sel('control.type', 'Ownership type', Z.CONTROL, { cls: 'wide', r: 1 })}
      ${c.type === '03' ? inp('control.other', 'Specify the nonprofit type', { cls: 'wide' }) : ''}${c.type === '09' ? inp('control.other', 'Specify country or province', { cls: 'wide' }) : ''}</div>
    <p class="q">Is the facility partly or fully owned or controlled by a non-US government or entity?</p>
    ${radios('control.foreign', [['no', 'No'], ['yes', 'Yes']], { r: 1 })}
    ${c.foreign === 'yes' ? `<div class="grid">${inp('control.country', 'Country of origin of the foreign entity')}</div>` : ''}`;
  }

  const SPEC_OPTS = Z.SPECS.map(s => [s.key, s.code + ' ' + s.name]);
  const CX = { W: 'Waived', M: 'Moderate', H: 'High', P: 'PPM' };
  function vTests() {
    const A = Z.analyze(st);
    const rows = st.tests.map((x, i) => {
      const allowed = x.cx === 'P' ? 'P' : (x.k || 'WMH');
      const nw = x.cx === 'M' || x.cx === 'H' || (x.cx === 'P' && A.nw.length);
      return `<tr>
        <td data-l="Analyte / test"><div><input aria-label="Analyte or test" data-k="tests.${i}.a" value="${esc(x.a)}" title="${esc(x.a)}" ${x.cx === 'P' ? 'readonly' : ''}>${x.h ? `<small>${esc(x.h)}</small>` : ''}</div></td>
        <td data-l="Test system">${x.cx === 'P' ? '<small>—</small>' : `<input aria-label="Test system or kit" data-k="tests.${i}.name" value="${esc(x.name)}" placeholder="Kit or instrument">`}</td>
        <td data-l="Manufacturer">${x.cx === 'P' ? '<small>—</small>' : `<input aria-label="Manufacturer" data-k="tests.${i}.mfr" value="${esc(x.mfr)}" placeholder="Manufacturer">`}</td>
        <td data-l="Complexity"><select aria-label="Complexity" data-k="tests.${i}.cx" data-r ${x.cx === 'P' ? 'disabled' : ''}>${x.cx ? '' : '<option value="">Choose…</option>'}${allowed.split('').map(c => `<option value="${c}" ${x.cx === c ? 'selected' : ''}>${CX[c]}</option>`).join('')}</select></td>
        <td data-l="Specialty">${nw ? `<select aria-label="Specialty" data-k="tests.${i}.s" data-r><option value="">Choose…</option>${SPEC_OPTS.map(([v, t]) => `<option value="${v}" ${x.s === v ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>` : '<small>Not needed</small>'}</td>
        <td data-l="Annual volume"><input aria-label="Annual volume" data-k="tests.${i}.vol" value="${esc(x.vol)}" inputmode="numeric" class="num"></td>
        <td><button type="button" class="x" data-act="delTest" data-i="${i}" aria-label="Remove ${esc(x.a || 'test')}">×</button></td></tr>`;
    }).join('');
    return `<p class="lead">Add every test the lab will run. Search the list, or add a test that isn't on it. Complexity follows the exact test system: look it up in the <a href="https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfClia/Search.cfm" target="_blank" rel="noopener">FDA CLIA database</a>.</p>
    <div class="adder">
      <label class="f wide" for="zg-q"><span>Search analytes, panels and PPM procedures</span><input id="zg-q" type="search" value="${esc(q)}" placeholder="e.g. glucose, CT/NG, CBC, KOH" autocomplete="off"></label>
      <div id="zg-res" class="res">${vResults()}</div>
      <button type="button" class="btn ghost" data-act="addCustom">Add a test not on the list</button>
    </div>
    ${panel.i !== '' ? vPanel() : ''}
    <div id="zg-tsum">${vTestSum(A)}</div>
    ${st.tests.length ? `<div class="scroll"><table class="tt stack"><colgroup><col style="width:25%"><col style="width:16%"><col style="width:15%"><col style="width:14%"><col style="width:18%"><col style="width:9%"><col style="width:48px"></colgroup><thead><tr><th>Analyte / test</th><th>Test system</th><th>Manufacturer</th><th>Complexity</th><th>Specialty</th><th>Annual volume</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>` : '<p class="empty">No tests yet.</p>'}
    ${vCertRoute(A)}
    <details class="guide"><summary>How to count tests for CLIA</summary><ul>
      <li>Chemistry: each measured analyte counts once; a lipid panel of total cholesterol, HDL and triglycerides is 3 tests. Calculated values (LDL calc, A/G ratio) don't count.</li>
      <li>Hematology: each measured CBC analyte counts; the WBC differential counts as one.</li>
      <li>Microbiology: one culture per test request per specimen; susceptibility is one per antibiotic group per organism; each Gram stain or AFB smear counts once.</li>
      <li>Urinalysis: a dipstick is one test whatever the number of pads; microscopic counts separately.</li>
      <li>Histopathology: each block (plus special stains). Cytology: each slide, not each case.</li>
      <li>Cytogenetics: each specimen type per patient. Other genetic tests: each result reported.</li>
      <li>Never count quality control, proficiency testing or calculations.</li></ul></details>`;
  }
  function vResults() {
    const s = q.trim().toLowerCase();
    if (s.length < 2) return '';
    const hit = t => t.toLowerCase().includes(s);
    const cat = Z.CATALOG.map((c, i) => ({ c, i })).filter(o => hit(o.c.a) || hit(Z.SPEC[o.c.s].name)).slice(0, 12);
    const pan = Z.PANELS.map((p, i) => ({ p, i })).filter(o => hit(o.p.name) || o.p.items.some(hit)).slice(0, 4);
    const ppm = Z.PPM.filter(p => hit(p.a) || s === 'ppm');
    if (!cat.length && !pan.length && !ppm.length) return `<p class="empty">Nothing matches. Use “Add a test not on the list”.</p>`;
    return pan.map(o => `<button type="button" data-act="pickPanel" data-i="${o.i}"><b>${esc(o.p.name)}</b><small>Panel · adds ${o.p.items.length} analytes</small></button>`).join('')
      + cat.map(o => `<button type="button" data-act="addCat" data-i="${o.i}"><b>${esc(o.c.a)}</b><small>${esc(Z.SPEC[o.c.s].code + ' ' + Z.SPEC[o.c.s].name)} · ${o.c.k.split('').map(k => CX[k]).join(' / ')}</small></button>`).join('')
      + ppm.map(p => `<button type="button" data-act="addPPM" data-id="${p.id}"><b>${esc(p.a)}</b><small>PPM procedure</small></button>`).join('');
  }
  function vPanel() {
    const p = Z.PANELS[+panel.i];
    return `<fieldset class="card"><legend>Add ${esc(p.name)}</legend><p class="small">${esc(p.items.join(', '))}</p><div class="grid">
      <label class="f" for="zg-pn"><span>Test system</span><input id="zg-pn" data-pk="name" value="${esc(panel.name)}" placeholder="Analyzer or kit"></label>
      <label class="f" for="zg-pm"><span>Manufacturer</span><input id="zg-pm" data-pk="mfr" value="${esc(panel.mfr)}"></label>
      <label class="f" for="zg-pc"><span>Complexity</span><select id="zg-pc" data-pk="cx"><option value="">Choose…</option>${['W', 'M', 'H'].map(c => `<option value="${c}" ${panel.cx === c ? 'selected' : ''}>${CX[c]}</option>`).join('')}</select></label>
      <label class="f" for="zg-pv"><span>Panels run per year</span><input id="zg-pv" data-pk="vol" value="${esc(panel.vol)}" inputmode="numeric"></label>
    </div><div class="row"><button type="button" class="btn" data-act="addPanel">Add ${p.items.length} analytes</button><button type="button" class="link" data-act="cancelPanel">Cancel</button></div></fieldset>`;
  }
  function vTestSum(A) {
    const nwVol = A.nw.reduce((t, x) => t + Z.num(x.vol), 0);
    return `<div class="sum">
      <div><span>Waived</span><b>${A.waived.length}</b><small>${Z.fmtN(A.vol.waived)} / yr</small></div>
      <div><span>PPM</span><b>${A.ppm.length}</b><small>${Z.fmtN(A.vol.ppm)} / yr</small></div>
      <div><span>Moderate</span><b>${A.mod.length}</b><small>${A.high.length} high</small></div>
      <div><span>Non-waived volume</span><b>${Z.fmtN(nwVol + (A.nw.length ? A.vol.ppm : 0))}</b><small>section 8 total</small></div>
      <div class="cert"><span>Certificate</span><b>${esc(Z.CERT_NAME[A.cert].replace(/ \(PPM\)$/, ''))}</b></div></div>`;
  }
  function vCertRoute(A) {
    if (!A.nw.length) return '';
    const specs = Object.keys(A.vol.specs);
    return `<h3>Who will survey the lab?</h3>
    ${radios('cert.route', [['compliance', 'Certificate of Compliance', 'Your State Agency surveys the lab every two years.'], ['accreditation', 'Certificate of Accreditation', 'An approved accreditation organization inspects the lab.']], { r: 1 })}
    ${st.cert.route === 'accreditation' ? `<p class="q">Accreditation organization(s)</p><div class="chips">${Z.AOS.map(([k, n]) => `<label class="chip" for="zg-ao-${k}"><input type="checkbox" id="zg-ao-${k}" data-act="ao" data-v="${k}" ${st.cert.aos.includes(k) ? 'checked' : ''}><span>${esc(n)}</span></label>`).join('')}</div>
      ${st.cert.aos.length > 1 && specs.length ? `<p class="q">Accrediting organization for each specialty</p><div class="grid three">${specs.map(k => `<label class="f" for="zg-sao-${k}"><span>${esc(k.replace(/[A-Z]$/, '') + ' ' + (Z.SPEC[k] ? Z.SPEC[k].name : ''))}</span><select id="zg-sao-${k}" data-k="cert.specAO.${k}">${st.cert.aos.map(a => `<option ${((st.cert.specAO[k] || st.cert.aos[0]) === a) ? 'selected' : ''}>${a}</option>`).join('')}</select></label>`).join('')}</div>` : ''}` : ''}`;
  }

  function vPeople() {
    const A = Z.analyze(st), nw = A.nw.length > 0;
    const need = [...new Set([...A.need.H, ...A.need.M])].sort((a, b) => a - b);
    return `<p class="lead">${nw ? 'List everyone with a CLIA position. These names fill the CMS-209 Laboratory Personnel Report; the director also goes on the CMS-116. Someone holding several positions is entered once with every position checked.' : 'A ' + esc(Z.CERT_NAME[A.cert]) + ' needs the laboratory director on the CMS-116. No CMS-209 is required.'}</p>
    <div id="zg-req">${vReq(A)}</div>
    ${st.people.map((p, i) => vPerson(p, i, A, need)).join('')}
    ${nw || A.ppm.length ? '<button type="button" class="btn ghost" data-act="addPerson">Add a person</button>' : ''}`;
  }
  function vReq(A) {
    if (!A.nw.length) return '';
    const has = r => st.people.some(p => p.roles[r]);
    const ts = new Set(), tc = new Set();
    st.people.forEach(p => { if (p.roles.TS) p.ts.forEach(n => ts.add(+n)); if (p.roles.TC) p.tc.forEach(n => tc.add(+n)); });
    const items = [['Laboratory director', st.people.filter(p => p.roles.LD).length === 1], ['Clinical consultant', has('CC')], ['Testing personnel', has('TP')]];
    if (A.high.length) items.push(['General supervisor', has('GS')]);
    [...A.need.H].sort((a, b) => a - b).forEach(n => items.push(['Technical supervisor — ' + Z.SPECS_209[n], ts.has(n)]));
    [...A.need.M].filter(n => !A.need.H.has(n)).sort((a, b) => a - b).forEach(n => items.push(['Technical consultant (or supervisor) — ' + Z.SPECS_209[n], tc.has(n) || ts.has(n)]));
    if (A.hasCytology) items.push(['Cytology general supervisor', has('CTGS')], ['Cytotechnologist', has('CT')]);
    return `<div class="req"><b>Required positions for this test menu</b><ul>${items.map(([t, ok]) => `<li class="${ok ? 'ok' : 'no'}">${ok ? '✓' : '○'} ${esc(t)}</li>`).join('')}</ul></div>`;
  }
  function vPerson(p, i, A, need) {
    const nw = A.nw.length > 0, k = `people.${i}`;
    const roleBox = (r) => `<label class="chip" for="zg-${p.id}-${r}"><input type="checkbox" id="zg-${p.id}-${r}" data-act="role" data-i="${i}" data-v="${r}" ${p.roles[r] ? 'checked' : ''}><span>${esc(Z.ROLE_LABEL[r])}</span></label>`;
    const specBoxes = (r) => {
      const arr = p[r.toLowerCase()];
      const list = need.length ? need : [];
      const others = Z.SPECS_209.map((_, n) => n).filter(n => n && !list.includes(n));
      return `<div class="sub"><span>${r === 'TC' ? 'Technical consultant for' : 'Technical supervisor for'}</span><div class="chips">${list.concat(arr.filter(n => !list.includes(+n)).map(Number)).map(n => `<label class="chip sm" for="zg-${p.id}-${r}-${n}"><input type="checkbox" id="zg-${p.id}-${r}-${n}" data-act="spec" data-i="${i}" data-r="${r}" data-v="${n}" ${arr.map(Number).includes(n) ? 'checked' : ''}><span>${n}. ${esc(Z.SPECS_209[n])}</span></label>`).join('')}
        <select aria-label="Add another specialty" data-act="specAdd" data-i="${i}" data-r="${r}"><option value="">Other specialty…</option>${others.filter(n => !arr.map(Number).includes(n)).map(n => `<option value="${n}">${n}. ${esc(Z.SPECS_209[n])}</option>`).join('')}</select></div></div>`;
    };
    const isLD = !!p.roles.LD;
    return `<fieldset class="card person"><legend>${isLD ? 'Laboratory director' : 'Person ' + (i + 1)}${p.last || p.first ? ' — ' + esc([p.first, p.last].filter(Boolean).join(' ')) : ''}</legend>
      <div class="grid four">${inp(k + '.last', 'Last name')}${inp(k + '.first', 'First name')}${inp(k + '.mi', 'MI', { opt: 1, max: 2 })}
        ${nw ? sel(k + '.level', 'Highest qualified level', [['H', 'High complexity (H)'], ['M', 'Moderate complexity (M)']]) : ''}</div>
      ${isLD || nw ? `<div class="grid">${isLD ? inp(k + '.phone', 'Director phone', { im: 'tel' }) : ''}${A.cert !== 'waiver' ? sel(k + '.degree', 'Highest qualification', Z.DEGREES, { cls: isLD ? '' : 'wide' }) : ''}
        ${A.cert !== 'waiver' ? inp(k + '.license', 'License or board certification', { opt: 1, cls: 'wide' }) : ''}</div>` : ''}
      ${nw ? `<div class="chips roles">${['LD', 'CC', 'TC', 'TS', 'GS', 'TP'].concat(A.hasCytology || p.roles.CTGS || p.roles.CT ? ['CTGS', 'CT'] : []).map(roleBox).join('')}</div>
        ${p.roles.TC ? specBoxes('TC') : ''}${p.roles.TS ? specBoxes('TS') : ''}` : (A.ppm.length && !isLD ? `<div class="chips roles">${roleBox('TP')}</div>` : '')}
      ${isLD ? vOtherLabs(A) : ''}
      ${!isLD ? `<button type="button" class="link danger" data-act="delPerson" data-i="${i}">Remove person</button>` : ''}
    </fieldset>`;
  }
  function vOtherLabs(A) {
    const yes = st.ldOther === 'yes';
    return `<div class="sub"><p class="q">Does this director also direct other separately certified labs? <small>CMS-116 section 10</small></p>
      ${radios('ldOther', [['no', 'No, only this lab'], ['yes', 'Yes']], { r: 1 })}
      ${yes ? st.otherLabs.map((o, j) => `<div class="grid ol">${inp(`otherLabs.${j}.clia`, 'CLIA number', { ph: '45D1234567', max: 12 })}${inp(`otherLabs.${j}.name`, 'Laboratory name')}<button type="button" class="x" data-act="delLab" data-i="${j}" aria-label="Remove lab">×</button></div>`).join('')
        + '<button type="button" class="link" data-act="addLab">Add another lab</button>' : ''}
      ${A.cert !== 'waiver' ? '<small class="block">For PPM, Compliance and Accreditation certificates, one person may direct at most five labs in total, this one included.</small>' : ''}</div>`;
  }

  function vReview() {
    const A = Z.analyze(st), issues = Z.validate(st);
    const blocks = issues.filter(x => x.lvl === 'block'), checks = issues.filter(x => x.lvl === 'check');
    const need209 = A.cert === 'compliance' || A.cert === 'accreditation';
    const stepName = Object.fromEntries(STEPS);
    const list = (arr, cls) => `<ul class="iss ${cls}">${arr.map(x => `<li><span>${esc(x.msg)}</span><button type="button" class="link" data-act="go" data-v="${x.step}">${esc(stepName[x.step])}</button></li>`).join('')}</ul>`;
    const intl = st.region === 'INTL';
    const nextSteps = [
      'Open the CMS-116 and check every entry. You can still edit it in any PDF reader.',
      (st.signer === 'owner' ? 'The owner' : 'The laboratory director') + ' signs and dates page 6 (ink or a secure electronic signature).',
      A.cert === 'waiver' ? null : 'Attach proof of the director’s qualifications: license, diploma or transcripts, and experience. Foreign degrees need a US equivalency evaluation.',
      intl ? 'Send the signed form to CMS following the international laboratory process (LabExcellence@cms.hhs.gov).' : 'Send the signed form to the CLIA State Agency' + (st.lab.state ? ' for ' + esc(st.lab.state) : '') + '. Do not include payment.',
      need209 ? 'Keep the CMS-209 ready and up to date. Surveyors review it at inspection, and some State Agencies ask for it with the application.' : null,
      'Watch your email for the fee coupon, then pay on Pay.gov.',
      A.cert === 'compliance' || A.cert === 'accreditation' ? 'You will first receive a Certificate of Registration, which lets you test until the survey or accreditation check.' : null,
    ].filter(Boolean);
    return `<div class="result"><span>Recommended</span><h3>${esc(Z.CERT_NAME[A.cert])}</h3>
      <p>${{ waiver: 'Only waived tests are on your menu.', ppm: 'Your menu has PPM procedures and no moderate or high complexity tests.', compliance: 'Your State Agency will survey the lab.', accreditation: 'Your accreditation organization will inspect the lab for CLIA.' }[A.cert]} ${A.level === 'H' ? 'Highest complexity: high.' : A.level === 'M' ? 'Highest complexity: moderate.' : ''}</p></div>
    ${blocks.length ? `<h3 class="bad">${blocks.length} to fix before the forms can be made</h3>${list(blocks, 'b')}` : '<p class="good">No blocking issues. Your forms are ready.</p>'}
    ${checks.length ? `<h3 class="warn">${checks.length} to check</h3>${list(checks, 'c')}` : ''}
    <h3>Your forms</h3>
    <div class="grid">${sel('signer', 'Printed name on the CMS-116 signature line', [['director', 'Laboratory director'], ['owner', 'Owner']])}</div>
    <div class="dl">
      <button type="button" class="btn" data-act="make116" ${blocks.length || busy ? 'disabled' : ''}>${busy === '116' ? 'Preparing…' : 'Download CMS-116 (PDF)'}</button>
      ${need209 ? `<button type="button" class="btn" data-act="make209" ${blocks.length || busy ? 'disabled' : ''}>${busy === '209' ? 'Preparing…' : 'Download CMS-209 (PDF)'}</button>` : ''}
      <button type="button" class="btn ghost" data-act="copy">Copy summary</button>
    </div>
    <div id="zg-note" class="note" role="status">${note}</div>
    <div id="zg-pick" hidden></div>
    <p class="small">The forms are the official CMS-116 (04/2026)${need209 ? ' and CMS-209 (09/2025)' : ''}, filled in your browser. Overflow rows go on attachment pages in the same format, with the “need more space” boxes checked. Signature and date are left for you.</p>
    <h3>Next steps</h3><ol class="steps">${nextSteps.map(s => `<li>${s}</li>`).join('')}</ol>
    ${CFG.expertUrl ? `<div class="callout"><b>Want a second pair of eyes?</b> Expert Review: Imad reviews every answer and returns a corrected application with notes. <a class="btn ghost" href="${esc(CFG.expertUrl)}">Get Expert Review</a></div>` : ''}
    <button type="button" class="link danger" data-act="reset">Start over</button>`;
  }

  /* ---------- render ---------- */
  function counts() {
    const iss = Z.validate(st), c = {};
    iss.forEach(x => { if (x.lvl === 'block') c[x.step] = (c[x.step] || 0) + 1; });
    return c;
  }
  function vNav() {
    const c = counts(), idx = STEPS.findIndex(s => s[0] === step);
    return STEPS.map(([k, t], i) => `<button type="button" data-act="go" data-v="${k}" class="${k === step ? 'on' : ''} ${i < idx && !c[k] ? 'done' : ''}" ${k === step ? 'aria-current="step"' : ''}><i>${i + 1}</i><span>${t}</span>${c[k] && i < idx ? `<em title="${c[k]} to fix">${c[k]}</em>` : ''}</button>`).join('');
  }
  const VIEWS = { start: vStart, lab: vLab, owner: vOwner, tests: vTests, people: vPeople, review: vReview };
  function render(keepFocus) {
    const a = document.activeElement, fid = keepFocus && a && a.id, pos = fid && a.selectionStart;
    const idx = STEPS.findIndex(s => s[0] === step);
    root.querySelector('.zg-nav').innerHTML = vNav();
    root.querySelector('.zg-body').innerHTML = `<h2>${STEPS[idx][1]}</h2>` + VIEWS[step]();
    root.querySelector('.zg-foot').innerHTML = `${idx > 0 ? `<button type="button" class="btn ghost" data-act="go" data-v="${STEPS[idx - 1][0]}">Back</button>` : '<span></span>'}
      ${idx < STEPS.length - 1 ? `<button type="button" class="btn" data-act="go" data-v="${STEPS[idx + 1][0]}">Next: ${STEPS[idx + 1][1]}</button>` : ''}`;
    if (fid) { const e = document.getElementById(fid); if (e) { e.focus(); try { if (pos != null) e.setSelectionRange(pos, pos); } catch (x) {} } }
    if (step === 'review') loadPdfLib().catch(() => {});
  }
  function refresh() {
    root.querySelector('.zg-nav').innerHTML = vNav();
    const A = Z.analyze(st);
    const ts = document.getElementById('zg-tsum'); if (ts) ts.innerHTML = vTestSum(A);
    const rq = document.getElementById('zg-req'); if (rq) rq.innerHTML = vReq(A);
  }

  /* ---------- events ---------- */
  root.addEventListener('input', e => {
    const t = e.target;
    if (t.id === 'zg-q') { q = t.value; document.getElementById('zg-res').innerHTML = vResults(); return; }
    if (t.dataset.pk) { panel[t.dataset.pk] = t.value; return; }
    if (!t.dataset.k) return;
    setPath(st, t.dataset.k, t.type === 'checkbox' ? t.checked : t.value);
    if (t.dataset.k === 'ldOther' && t.value === 'yes' && !st.otherLabs.length) st.otherLabs.push({ clia: '', name: '' });
    save();
    if (t.hasAttribute('data-r') && (t.type === 'radio' || t.type === 'checkbox' || t.tagName === 'SELECT')) render(); else refresh();
  });
  root.addEventListener('change', e => {
    const t = e.target, act = t.dataset.act;
    if (t.dataset.pk) { panel[t.dataset.pk] = t.value; return; }
    if (act === 'ao') { const v = t.dataset.v; st.cert.aos = t.checked ? [...new Set(st.cert.aos.concat(v))] : st.cert.aos.filter(x => x !== v); save(); render(); return; }
    if (act === 'role') {
      const p = st.people[+t.dataset.i], r = t.dataset.v;
      if (r === 'LD' && t.checked) st.people.forEach(x => x.roles.LD = false);
      p.roles[r] = t.checked;
      if (r === 'TC' && !t.checked) p.tc = []; if (r === 'TS' && !t.checked) p.ts = [];
      save(); render(); return;
    }
    if (act === 'spec') {
      const p = st.people[+t.dataset.i], key = t.dataset.r.toLowerCase(), n = +t.dataset.v;
      p[key] = t.checked ? [...new Set(p[key].map(Number).concat(n))] : p[key].map(Number).filter(x => x !== n);
      save(); refresh(); return;
    }
    if (act === 'specAdd' && t.value) { const p = st.people[+t.dataset.i], key = t.dataset.r.toLowerCase(); p[key] = [...new Set(p[key].map(Number).concat(+t.value))]; save(); render(); return; }
    if (t.dataset.k && t.hasAttribute('data-r')) render();
  });
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (!b || b.tagName === 'INPUT' || b.tagName === 'SELECT') return;
    const act = b.dataset.act, i = +b.dataset.i;
    const A = () => Z.analyze(st);
    switch (act) {
      case 'go': step = b.dataset.v; save(); render(); root.scrollIntoView({ block: 'start', behavior: 'smooth' }); break;
      case 'copyMon': { const m = st.lab.hours.Monday; ['Tuesday', 'Wednesday', 'Thursday', 'Friday'].forEach(d => st.lab.hours[d] = { from: m.from, to: m.to }); save(); render(); break; }
      case 'copyMonAll': { const m = st.lab.hours.Monday; Z.DAYS.forEach(d => st.lab.hours[d] = { from: m.from, to: m.to }); save(); render(); break; }
      case 'clearHours': Z.DAYS.forEach(d => st.lab.hours[d] = { from: '', to: '' }); save(); render(); break;
      case 'addSite': st.lab.sites.push({ name: '', addr: '', city: '', state: '', zip: '', phone: '', tests: '' }); save(); render(); break;
      case 'delSite': st.lab.sites.splice(i, 1); save(); render(); break;
      case 'addCat': { const c = Z.CATALOG[i]; st.tests.push({ id: uid(), a: c.a, h: c.h, k: c.k, name: '', mfr: '', cx: c.k.length === 1 ? c.k : '', s: c.s, vol: '' }); q = ''; save(); render(); focusLast(); break; }
      case 'addPPM': { const p = Z.PPM.find(x => x.id === b.dataset.id); if (st.tests.some(x => x.ppm === p.id)) { q = ''; render(); break; } st.tests.push({ id: uid(), a: p.a, k: 'P', name: '', mfr: '', cx: 'P', s: p.s, vol: '', ppm: p.id }); q = ''; save(); render(); break; }
      case 'addCustom': st.tests.push({ id: uid(), a: q.trim(), k: 'WMH', name: '', mfr: '', cx: '', s: '', vol: '' }); q = ''; save(); render(); focusLast(); break;
      case 'pickPanel': panel = { i: String(i), name: '', mfr: '', cx: '', vol: '' }; q = ''; render(); break;
      case 'cancelPanel': panel.i = ''; render(); break;
      case 'addPanel': {
        const p = Z.PANELS[+panel.i];
        p.items.forEach(a => { const c = Z.CATALOG.find(x => x.a === a) || { a, s: '', k: 'WMH', h: '' }; st.tests.push({ id: uid(), a: c.a, h: c.h, k: c.k, name: panel.name, mfr: panel.mfr, cx: c.k.includes(panel.cx) ? panel.cx : '', s: c.s, vol: panel.vol }); });
        panel.i = ''; save(); render(); break;
      }
      case 'delTest': st.tests.splice(i, 1); save(); render(); break;
      case 'addPerson': st.people.push({ id: uid(), last: '', first: '', mi: '', roles: A().nw.length ? {} : { TP: true }, tc: [], ts: [], level: 'H', degree: '', license: '', notes: '', phone: '' }); save(); render(); break;
      case 'delPerson': st.people.splice(i, 1); save(); render(); break;
      case 'addLab': st.otherLabs.push({ clia: '', name: '' }); save(); render(); break;
      case 'delLab': st.otherLabs.splice(i, 1); save(); render(); break;
      case 'make116': make('116'); break;
      case 'make209': make('209'); break;
      case 'copy': copySummary(); break;
      case 'reset': if (b.dataset.sure) { st = Z.blankState(); step = 'start'; q = ''; note = ''; save(); render(); } else { b.dataset.sure = '1'; b.textContent = 'Click again to erase all answers'; } break;
    }
  });
  function focusLast() { const r = root.querySelectorAll('.tt tbody tr'); const last = r[r.length - 1]; const f = last && last.querySelector('input:not([readonly])'); if (f) f.focus(); }

  /* ---------- PDFs ---------- */
  let libP = null;
  function loadPdfLib() {
    if (window.PDFLib) return Promise.resolve(window.PDFLib);
    if (!libP) libP = new Promise((res, rej) => { const s = document.createElement('script'); s.src = CFG.pdflib; s.onload = () => res(window.PDFLib); s.onerror = () => { libP = null; rej(new Error('pdf-lib')); }; document.head.appendChild(s); });
    return libP;
  }
  async function formBytes(which) {
    if (blobs[which]) return blobs[which];
    const r = await fetch(CFG['cms' + which]);
    if (!r.ok) throw new Error('fetch');
    const b = await r.arrayBuffer();
    blobs[which] = b; return b;
  }
  function setNote(h) { note = h; const n = document.getElementById('zg-note'); if (n) n.innerHTML = h; }
  async function make(which) {
    busy = which; render();
    try {
      const PDFLib = await loadPdfLib();
      let bytes;
      try { bytes = await formBytes(which); } catch (e) { busy = ''; render(); askForFile(which); return; }
      const res = which === '116' ? await Z.fill116(PDFLib, bytes.slice(0), st) : await Z.fill209(PDFLib, bytes.slice(0), st);
      if (res.missing.length > 3) { delete blobs[which]; throw new Error('version'); }
      const name = (which === '116' ? 'CMS-116 ' : 'CMS-209 ') + (st.lab.name || 'CLIA').replace(/[^\w .-]+/g, '').trim().slice(0, 60) + '.pdf';
      busy = ''; render();
      const how = await saveFile(name, res.bytes);
      setNote(how === 'saved' ? `<b>${esc(name)}</b> is ready.${res.attachCount ? ' It includes ' + res.attachCount + ' attachment page' + (res.attachCount > 1 ? 's' : '') + ' after the form.' : ''}${which === '209' && res.pages > 1 ? ' It includes ' + (res.pages - 1) + ' continuation sheet' + (res.pages > 2 ? 's' : '') + '.' : ''}` : how);
    } catch (e) {
      busy = ''; render();
      setNote(e.message === 'version' ? 'That file is not the current CMS form. Use the CMS-116 (04/2026) or CMS-209 (09/2025) from cms.gov.' : e.message === 'pdf-lib' ? 'The PDF tool could not load. Check your connection and try again.' : 'Something went wrong while filling the form. Please try again.');
    }
  }
  function askForFile(which) {
    const box = document.getElementById('zg-pick'); if (!box) return;
    box.hidden = false;
    box.innerHTML = `<div class="callout"><b>The blank CMS-${which} could not be loaded from this site.</b> Download it from cms.gov, then choose the file here and it will be filled in your browser.
      <label class="f" for="zg-file"><span>Blank CMS-${which} PDF</span><input id="zg-file" type="file" accept="application/pdf,.pdf"></label></div>`;
    document.getElementById('zg-file').addEventListener('change', async ev => {
      const f = ev.target.files && ev.target.files[0]; if (!f) return;
      blobs[which] = await f.arrayBuffer(); box.hidden = true; make(which);
    });
  }
  async function saveFile(name, bytes) {
    const c = window.claude;
    if (c && c.use) {
      let d = null; try { d = await c.use('downloads'); } catch (e) {}
      if (d) {
        try { await d.save({ filename: name, data: new Blob([bytes], { type: 'application/pdf' }) }); return 'saved'; }
        catch (e) { return e && e.code === 'declined' ? 'Download cancelled.' : 'The download could not start here. Open the page in a browser to save the file.'; }
      }
    }
    const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
    const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    return 'saved';
  }
  async function copySummary() {
    const t = Z.summary(st);
    try { await navigator.clipboard.writeText(t); setNote('Summary copied.'); }
    catch (e) { setNote('<textarea readonly rows="8" aria-label="Summary">' + esc(t) + '</textarea>'); }
  }

  /* ---------- boot ---------- */
  load();
  root.innerHTML = `<nav class="zg-nav" aria-label="Wizard steps"></nav><section class="zg-body"></section><div class="zg-foot"></div>`;
  render();
})();
