const LABEL_IDS = {
  "Naproxen": "727913f6-9542-4a2d-9318-4b7ff521bffd",
  "Amoxicillin": "62bb4ef1-bda3-597b-e063-6294a90a4425",
  "Azithromycin": "a2754618-3df1-4b89-aa09-fdff4b71b7e4",
  "Doxycycline": "10b8bf71-4311-41e8-a891-bab8bc86863f",
  "Metformin": "0f251f2c-97f3-4048-84f2-81fea03685aa",
  "Glipizide": "62d69e20-16fb-f437-e063-6294a90aa52e",
  "Lisinopril": "43e2c8d1-3704-4323-bcaf-f582572b81f7",
  "Losartan": "68ed9727-987e-4bb6-98b4-b98150bb6404",
  "Amlodipine": "c6b1a481-670f-423a-9262-8b7fd8d595c7",
  "Atorvastatin": "632834e7-fe29-7a26-e063-6294a90a0484",
  "Omeprazole": "0fb314cb-6291-422c-98ff-24d8449992f6",
  "Famotidine": "5ed77259-5dd9-4634-a073-346693488c4f",
  "Ondansetron": "36d64400-2d13-4a1a-a1ca-4741cd3d3f1a",
  "Albuterol": "081b7bbb-6692-4512-b135-863b73bf30a5",
  "Montelukast": "1ee9f233-1406-4c70-a9b0-e7432bff165e",
  "Sertraline": "fa260c6c-9f6a-46a3-91ce-5665739d87e7",
  "Fluoxetine": "32afb28a-dc4c-4a7e-9701-1825f805e7df",
  "Levothyroxine": "412fc3f4-d9e0-49c5-b042-a6010aea7e5e"
};
/* Educational summaries. Sources are linked individually in each record. */
const DRUGS = [
  ["Acetaminophen","Analgesic / antipyretic","Pain & inflammation","Mild to moderate pain and fever.","Its pain-relieving mechanism is not fully understood. It acts mainly in the central nervous system.","Usually well tolerated. Serious skin reactions are rare.","a681004"],
  ["Ibuprofen","Nonsteroidal anti-inflammatory drug (NSAID)","Pain & inflammation","Pain, fever and inflammation.","Inhibits cyclooxygenase enzymes, reducing prostaglandin production.","Constipation, gas, dizziness.","a682159"],
  ["Naproxen","Nonsteroidal anti-inflammatory drug (NSAID)","Pain & inflammation","Pain and inflammation in conditions such as arthritis.","Inhibits cyclooxygenase enzymes and reduces prostaglandin synthesis.","Headache, dizziness, constipation.","a681029"],
  ["Amoxicillin","Aminopenicillin antibiotic","Anti-infectives","Certain susceptible bacterial infections.","Inhibits bacterial cell-wall synthesis by binding penicillin-binding proteins.","Diarrhea, nausea, vomiting.","a685001"],
  ["Azithromycin","Macrolide antibiotic","Anti-infectives","Certain susceptible bacterial infections.","Binds the bacterial 50S ribosomal subunit and inhibits protein synthesis.","Nausea, diarrhea, stomach pain.","a697037"],
  ["Doxycycline","Tetracycline antibiotic","Anti-infectives","Certain bacterial infections and prevention of malaria.","Binds the bacterial 30S ribosomal subunit and inhibits protein synthesis.","Nausea, vomiting, diarrhea.","a682063"],
  ["Metformin","Biguanide","Diabetes","Blood glucose management in type 2 diabetes.","Reduces glucose production in the liver and improves insulin sensitivity.","Diarrhea, nausea, stomach discomfort.","a696005"],
  ["Glipizide","Sulfonylurea","Diabetes","Blood glucose management in type 2 diabetes.","Stimulates pancreatic beta cells to release insulin.","Dizziness, diarrhea, low blood glucose.","a684060"],
  ["Lisinopril","ACE inhibitor","Cardiovascular","High blood pressure and certain heart conditions.","Inhibits angiotensin-converting enzyme, reducing formation of angiotensin II.","Dry cough, dizziness, headache.","a692051"],
  ["Losartan","Angiotensin II receptor blocker (ARB)","Cardiovascular","High blood pressure and certain kidney complications of diabetes.","Blocks angiotensin II receptors, helping blood vessels relax.","Diarrhea, heartburn, muscle cramps.","a695008"],
  ["Amlodipine","Calcium channel blocker","Cardiovascular","High blood pressure and certain forms of angina.","Inhibits calcium entry into vascular smooth muscle, relaxing arteries.","Ankle swelling, dizziness, flushing.","a692044"],
  ["Atenolol","Beta blocker","Cardiovascular","High blood pressure and angina.","Blocks predominantly beta-1 adrenergic receptors, slowing heart rate.","Tiredness, dizziness, nausea.","a684031"],
  ["Hydrochlorothiazide","Thiazide diuretic","Cardiovascular","High blood pressure and fluid retention.","Reduces sodium reabsorption in the distal kidney tubule, increasing urine output.","Headache, diarrhea, frequent urination.","a682571"],
  ["Atorvastatin","Statin","Cardiovascular","Lowering cholesterol and reducing cardiovascular risk.","Inhibits HMG-CoA reductase, reducing cholesterol synthesis and increasing hepatic LDL clearance.","Diarrhea, heartburn, joint pain.","a600045"],
  ["Omeprazole","Proton pump inhibitor (PPI)","Digestive","Acid-related conditions such as reflux and certain ulcers.","Inhibits the proton pump in stomach parietal cells, reducing acid secretion.","Headache, diarrhea, nausea.","a693050"],
  ["Famotidine","Histamine H2 receptor blocker","Digestive","Heartburn and certain acid-related conditions.","Blocks histamine H2 receptors in the stomach, reducing acid secretion.","Headache, dizziness, constipation or diarrhea.","a687011"],
  ["Ondansetron","5-HT3 receptor antagonist","Digestive","Prevention of nausea and vomiting associated with certain treatments or procedures.","Blocks serotonin 5-HT3 receptors involved in the vomiting reflex. Its full antiemetic mechanism is not established.","Headache, constipation, tiredness.","a601209"],
  ["Cetirizine","Second-generation H1 antihistamine","Allergy & respiratory","Allergy symptoms and hives.","Blocks peripheral histamine H1 receptors to reduce allergy symptoms.","Drowsiness, dry mouth, tiredness.","a623043"],
  ["Loratadine","Second-generation H1 antihistamine","Allergy & respiratory","Allergy symptoms and hives.","Blocks peripheral histamine H1 receptors to reduce allergy symptoms.","Headache, drowsiness, tiredness.","a697038"],
  ["Albuterol","Short-acting beta-2 agonist","Allergy & respiratory","Relief or prevention of bronchospasm in certain airway conditions.","Stimulates beta-2 adrenergic receptors, relaxing airway smooth muscle.","Tremor, nervousness, headache.","a607004"],
  ["Montelukast","Leukotriene receptor antagonist","Allergy & respiratory","Long-term asthma control and certain allergic rhinitis symptoms.","Blocks cysteinyl leukotriene receptors involved in airway inflammation and narrowing.","Headache, stomach pain. Serious mood or behavior changes are an important warning.","a600014"],
  ["Sertraline","Selective serotonin reuptake inhibitor (SSRI)","Nervous system","Depression and several anxiety-related disorders.","Inhibits serotonin reuptake in the nervous system.","Nausea, diarrhea, heartburn. The label warns of increased risk of suicidal thoughts and behaviors in younger people.","a697048"],
  ["Fluoxetine","Selective serotonin reuptake inhibitor (SSRI)","Nervous system","Depression and several other psychiatric conditions.","Inhibits serotonin reuptake in the nervous system.","Nausea, dry mouth, sleep changes. The label warns of increased risk of suicidal thoughts and behaviors in younger people.","a689006"],
  ["Levothyroxine","Thyroid hormone replacement","Endocrine","Replacement of thyroid hormone in hypothyroidism.","Acts as synthetic thyroxine (T4), which tissues can convert to active T3.","Headache, nervousness, palpitations can occur with excess thyroid hormone.","a682461"]
].map(([name, classification, category, uses, mechanism, effects, source], id) => ({
  id, name, classification, category, uses, mechanism, effects,
  source: 'https://medlineplus.gov/druginfo/meds/' + source + '.html',
  labelSource: LABEL_IDS[name] ? 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=' + LABEL_IDS[name] : null
}));

const EXTRA_QUESTIONS = [
  ["Which enzyme is inhibited by statins such as atorvastatin?", "HMG-CoA reductase", ["Cyclooxygenase", "Angiotensin-converting enzyme", "Dihydrofolate reductase"], "Atorvastatin inhibits HMG-CoA reductase, an enzyme involved in cholesterol synthesis.", 13],
  ["Which bacterial ribosomal subunit does azithromycin bind?", "50S", ["30S", "40S", "60S"], "Azithromycin is a macrolide that inhibits bacterial protein synthesis at the 50S subunit.", 4],
  ["How does glipizide lower blood glucose?", "It stimulates insulin release", ["It blocks H1 receptors", "It inhibits the proton pump", "It blocks beta-2 receptors"], "Glipizide is a sulfonylurea that stimulates pancreatic beta cells to release insulin.", 7],
  ["Which receptor does losartan block?", "Angiotensin II receptor", ["Histamine H2 receptor", "Serotonin 5-HT3 receptor", "Beta-1 adrenergic receptor"], "Losartan blocks angiotensin II receptors, helping blood vessels relax.", 9],
  ["What does omeprazole inhibit in stomach cells?", "The proton pump", ["The sodium-glucose cotransporter", "The H1 receptor", "The beta-1 receptor"], "Omeprazole inhibits the gastric proton pump and reduces acid secretion.", 14],
  ["Which receptor does albuterol stimulate?", "Beta-2 adrenergic receptor", ["Beta-1 adrenergic receptor", "Histamine H2 receptor", "Angiotensin II receptor"], "Albuterol stimulates beta-2 receptors and relaxes airway smooth muscle.", 19]
];

function buildQuestions(drugs) {
  const classes = [...new Set(drugs.map(d => d.classification))];
  const basic = drugs.map((d, i) => {
    const distractors = [3, 7, 11].map(step => classes[(classes.indexOf(d.classification) + step) % classes.length]);
    return { prompt: 'Which classification best describes ' + d.name + '?', answer: d.classification,
      options: distractors, explanation: d.name + ' is classified as ' + d.classification + '. ' + d.mechanism, drugId: i };
  });
  return basic.concat(EXTRA_QUESTIONS.map(([prompt, answer, options, explanation, drugId]) =>
    ({prompt, answer, options, explanation, drugId}))).map((q, i) => {
      const options = [...q.options];
      options.splice((i * 3 + 1) % 4, 0, q.answer);
      return {...q, options, correctIndex: options.indexOf(q.answer)};
    });
}
