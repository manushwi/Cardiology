export interface Procedure {
  slug: string;
  title: string;
  eyebrow: string;
  tagline: string;
  summary: string;
  overview: string;
  details: string[];
  benefits: string[];
  recommendedFor: string[];
  image: string;
  alt: string;
  featured?: boolean;
}

export const procedures: Procedure[] = [
  {
    slug: 'complex-coronary-angioplasty',
    title: 'Complex Coronary Angioplasty',
    eyebrow: 'INTERVENTION',
    tagline: 'Restoring perfusion through precision, high-risk coronary revascularization.',
    summary:
      'Advanced catheter-based PCI with rotational atherectomy, bifurcation stenting, and IVUS guidance for severely calcified or multi-vessel disease.',
    overview:
      'Complex coronary angioplasty addresses coronary artery disease that does not respond to standard angioplasty alone. Using advanced guide-catheter support, imaging-guided wire placement, and specialized debulking tools, we reopen heavily calcified, tortuous, or chronically occluded vessels safely and durably.',
    details: [
      'Intravascular ultrasound (IVUS) and pressure-wire physiology to guide stent sizing and optimize expansion.',
      'Rotational or orbital atherectomy for heavily calcified lesions resistant to balloon dilation.',
      'Bifurcation and left-main stenting techniques for anatomically challenging disease.',
      'Drug-eluting stent implantation with post-dilatation for maximal lumen gain.',
    ],
    benefits: [
      'Restores blood flow to the heart muscle and relieves angina.',
      'Avoids the need for open-heart bypass surgery in suitable patients.',
      'Short hospital stay with rapid return to daily activity.',
      'Durable long-term outcomes using advanced imaging and stent technology.',
    ],
    recommendedFor: [
      'Heavily calcified or tortuous coronary arteries.',
      'Chronic total occlusions (CTO).',
      'Left-main or bifurcation coronary disease.',
      'Multi-vessel disease where surgery carries high risk.',
    ],
    image: '/assets/procedures/complex-coronary-angioplasty.gif',
    alt: 'Complex coronary angioplasty with a stent being deployed in a narrowed artery',
  },
  {
    slug: 'pacemaker-implantation',
    title: 'Pacemaker Implantation (PPI)',
    eyebrow: 'ELECTROPHYSIOLOGY',
    tagline: 'A permanent pacing system engineered to restore a reliable heartbeat.',
    summary:
      'Permanent pacemaker (PPI) implantation for bradyarrhythmias and conduction blocks, using single, dual, or MRI-conditional pacing systems.',
    overview:
      'A permanent pacemaker continuously monitors the heart and delivers electrical impulses to maintain an adequate heart rate when the natural pacemaker fails. We perform implantation through a minimally invasive pocket procedure under local anesthesia with fluoroscopic guidance.',
    details: [
      'Single-chamber, dual-chamber, and MRI-conditional device options matched to the individual rhythm disorder.',
      'Programmed to preserve atrioventricular synchrony and physiologic rate response.',
      'Careful pocket creation for comfort, low infection risk, and cosmetic appearance.',
      'Device interrogation and remote monitoring after implantation.',
    ],
    benefits: [
      'Relieves dizziness, fainting, and fatigue caused by a slow heart rate.',
      'Restores functional capacity and quality of daily life.',
      'Minimally invasive with a short recovery time.',
      'Lifelong rhythm support with regular scheduled checks.',
    ],
    recommendedFor: [
      'Symptomatic sinus node dysfunction.',
      'High-grade atrioventricular (heart) block.',
      'Bradycardia associated with certain medications.',
      'Pacemaker-dependent conduction disease.',
    ],
    image: '/assets/procedures/pacemaker-implantation.gif',
    alt: 'Permanent pacemaker leads placed within the heart chambers',
  },
  {
    slug: 'icd-crtd-implantation',
    title: 'ICD & CRTD Implantation',
    eyebrow: 'ADVANCED DEVICES',
    tagline: 'Protecting against sudden cardiac arrest while resynchronizing the failing heart.',
    summary:
      'Implantable cardioverter-defibrillator (ICD) and cardiac resynchronization therapy defibrillator (CRTD) therapy for high-risk and failing hearts.',
    overview:
      'An ICD continuously monitors for dangerous ventricular arrhythmias and delivers life-saving shocks, while a CRTD additionally resynchronizes the pumping chambers in heart failure. These devices are implanted under sedation using precise lead placement and defibrillation testing.',
    details: [
      'Transvenous or subcutaneous ICD systems matched to the rhythm risk profile.',
      'CRTD provides biventricular pacing to improve coordination of contraction.',
      'Anti-tachycardia pacing minimizes unnecessary shocks.',
      'Remote monitoring for early detection of arrhythmic or device events.',
    ],
    benefits: [
      'Protection against sudden cardiac death from ventricular arrhythmias.',
      'Improves symptoms and pumping function in heart failure.',
      'Automated, painless pacing terminates many dangerous rhythms.',
      'Continuous surveillance reduces emergency hospitalizations.',
    ],
    recommendedFor: [
      'Survivors of cardiac arrest or sustained ventricular arrhythmia.',
      'Severely reduced ejection fraction with heart failure.',
      'Patients with prior heart attack and high arrhythmic risk.',
      'Dyssynchronous heart failure requiring resynchronization.',
    ],
    image: '/assets/procedures/icd-crtd-implantation.gif',
    alt: 'Implantable cardioverter-defibrillator leads positioned within the heart',
  },
  {
    slug: 'tavi-tavr',
    title: 'TAVI / TAVR Surgery',
    eyebrow: 'STRUCTURAL',
    tagline: 'Valve replacement without open-heart surgery, via a transfemoral approach.',
    summary:
      'Transcatheter aortic valve implantation (TAVI/TAVR) for severe aortic stenosis using a valve delivered through the catheter — ideal for high-risk patients.',
    overview:
      'TAVI/TAVR replaces a narrowed aortic valve using a collapsible bioprosthetic valve delivered through a catheter, usually via the femoral artery, avoiding open-heart surgery and cardiopulmonary bypass. A heart-team approach ensures precise sizing and safe positioning.',
    details: [
      'Comprehensive pre-procedural CT and echocardiographic sizing.',
      'Valve-in-valve capability for failing prior bioprosthetic valves.',
      'Transfemoral access with a short, well-tolerated recovery.',
      'Live fluoroscopic and echocardiographic guidance during deployment.',
    ],
    benefits: [
      'Avoids open-heart surgery and sternal incision.',
      'Rapid recovery and short hospital stay.',
      'Dramatically relieves breathlessness, chest pain, and fatigue.',
      'A safe, effective option for older or high-risk patients.',
    ],
    recommendedFor: [
      'Severe symptomatic aortic stenosis.',
      'Older or frail patients unsuitable for open surgery.',
      'Patients with prior cardiac surgery or significant comorbidities.',
      'Degenerative aortic valve disease.',
    ],
    image: '/assets/procedures/tavi-tavr.gif',
    alt: 'Transcatheter aortic valve replacement device positioned across the aortic valve',
  },
  {
    slug: 'asd-vsd-pda-closure',
    title: 'ASD, VSD & PDA Closure',
    eyebrow: 'CONGENITAL',
    tagline: 'Closing abnormal heart openings through a minimally invasive catheter procedure.',
    summary:
      'Device closure of atrial septal defects (ASD), ventricular septal defects (VSD), and patent ductus arteriosus (PDA) without open surgery.',
    overview:
      'These structural defects create abnormal shunting of blood between heart chambers or vessels. Using a closure device delivered through a sheath, we seal the defect percutaneously — avoiding open-heart surgery, with excellent cosmetic and recovery outcomes.',
    details: [
      'Echocardiographic and angiographic sizing of the defect.',
      'Amplatzer-style occluder devices tailored to each anatomy.',
      'Real-time imaging confirmation of complete closure.',
      'Follow-up echocardiography to verify device stability and function.',
    ],
    benefits: [
      'No chest incision and minimal scarring.',
      'Closes the defect in a single sitting procedure.',
      'Relieves breathlessness, fatigue, and risk of infection.',
      'Rapid recovery with a very short hospital stay.',
    ],
    recommendedFor: [
      'Secundum atrial septal defect (ASD) with suitable anatomy.',
      'Selected ventricular septal defects (VSD).',
      'Patent ductus arteriosus (PDA) in children and adults.',
      'Significant shunts leading to volume overload or symptoms.',
    ],
    image: '/assets/procedures/asd-vsd-pda-closure.gif',
    alt: 'Closure device sealing a septal defect between the heart chambers',
  },
  {
    slug: 'radial-coronary-angiography',
    title: 'Radial Coronary Angiography',
    eyebrow: 'DIAGNOSTICS',
    tagline: 'Detailed coronary imaging through the wrist — safe, fast, and comfortable.',
    summary:
      'Diagnostic coronary angiography performed via the radial artery at the wrist, offering lower bleeding risk and a faster recovery than femoral access.',
    overview:
      'Radial coronary angiography visualizes the coronary arteries to detect narrowing or blockage. Access through the radial artery at the wrist is preferred for its low bleeding risk, immediate ambulation, and patient comfort, and often proceeds directly to angioplasty when indicated.',
    details: [
      'Wrist (radial) access for reduced vascular complications.',
      'High-resolution selective coronary imaging in multiple views.',
      'Pressure-wire and intravascular imaging available for functional assessment.',
      'Day-care procedure with prompt discharge.',
    ],
    benefits: [
      'Lower risk of bleeding and access-site complications.',
      'Immediate mobilization and a very short recovery.',
      'More comfortable for the patient during and after the test.',
      'Can be combined seamlessly with angioplasty if a blockage is found.',
    ],
    recommendedFor: [
      'Evaluation of unexplained chest pain or suspected coronary disease.',
      'Pre-operative cardiac risk assessment.',
      'Follow-up after stenting or bypass surgery.',
      'Assessment of heart failure of uncertain cause.',
    ],
    image: '/assets/procedures/radial-coronary-angiography.gif',
    alt: 'Coronary angiography catheter entering the heart via the radial artery at the wrist',
  },
  {
    slug: 'rota-ablation-atherectomy',
    title: 'Rota-ablation (Atherectomy)',
    eyebrow: 'INTERVENTION',
    tagline: 'Diamond-tipped rotational atherectomy for rock-hard, severely calcified blockages.',
    summary:
      'Diamond-tipped drilling to safely clear rock-hard, severely calcified arterial blockages.',
    overview:
      'Rota-ablation uses a high-speed diamond-tipped burr to shave and pulverize severely calcified plaque that balloons and stents cannot cross or expand. The pulverized particles pass harmlessly through the bloodstream, creating a smooth channel for subsequent balloon and stent therapy.',
    details: [
      'Rotational atherectomy with a high-speed diamond burr.',
      'IVUS and pressure-wire assessment of the calcified segment.',
      'Saline flush and controlled passes for maximal safety.',
      'Seamless transition to balloon dilatation and stenting.',
    ],
    benefits: [
      'Opens vessels that resist balloon or stent expansion.',
      'Restores optimal blood flow in severe calcific disease.',
      'Enables precise, complete stent expansion.',
      'Avoids bypass surgery in otherwise inoperable calcified disease.',
    ],
    recommendedFor: [
      'Heavily calcified coronary or peripheral lesions.',
      'Undilatable plaques that resist balloon expansion.',
      'Ostial or tortuous calcified vessels.',
      'In-stent restenosis with heavy calcification.',
    ],
    image: '/assets/procedures/rota-ablation-atherectomy.gif',
    alt: 'Diamond-tipped rotational atherectomy burr clearing calcified plaque',
  },
  {
    slug: 'peripheral-angioplasty',
    title: 'Peripheral Angioplasty',
    eyebrow: 'VASCULAR',
    tagline: 'Restoring blood flow to the legs to relieve cramping and protect the limb.',
    summary:
      'Restoring blood flow to the legs to treat severe cramping and prevent limb amputation.',
    overview:
      'Peripheral angioplasty reopens narrowed or blocked arteries supplying the legs, treating claudication, rest pain, and non-healing wounds. Balloon, drug-coated, and stent techniques restore circulation, relieve pain, and protect the limb from amputation.',
    details: [
      'Balloon angioplasty of iliac, femoral, or below-knee arteries.',
      'Stent or drug-coated balloon options tailored to each lesion.',
      'Crossing chronic occlusions with specialized guidewires.',
      'Completion angiography to confirm restored flow.',
    ],
    benefits: [
      'Relieves leg cramping and enables longer walking distances.',
      'Heals chronic ulcers and prevents limb loss.',
      'Day-care procedure through a tiny access site.',
      'Fast recovery with durable symptom relief.',
    ],
    recommendedFor: [
      'Intermittent claudication that limits daily activity.',
      'Critical limb ischemia with rest pain.',
      'Non-healing diabetic or ischemic ulcers.',
      'Failing vascular bypass grafts.',
    ],
    image: '/assets/procedures/peripheral-angioplasty.gif',
    alt: 'Balloon angioplasty reopening a narrowed artery in the leg',
  },
  {
    slug: 'structural-heart-treatment',
    title: 'Structural Heart Treatment',
    eyebrow: 'STRUCTURAL',
    tagline: 'Minimally invasive catheter techniques that avoid open-heart surgery.',
    summary:
      'Avoid the trauma of open-heart surgery. Using cutting-edge, minimally invasive catheter techniques.',
    overview:
      'Structural heart treatment uses catheter-based techniques to correct a wide range of valve and septal disorders without opening the chest. Advanced 3D imaging guides precise device placement, delivering durable results and a dramatically faster recovery.',
    details: [
      'Transcatheter valve repair and replacement options.',
      'Device closure of septal defects.',
      'Advanced 3D echocardiographic and fluoroscopic guidance.',
      'Heart-team evaluation and personalized treatment planning.',
    ],
    benefits: [
      'No sternotomy or cardiopulmonary bypass required.',
      'Dramatically faster recovery than open surgery.',
      'Low complication profile even in complex patients.',
      'Treats conditions that once required major surgery.',
    ],
    recommendedFor: [
      'Aortic or mitral valve disease in high-risk patients.',
      'Septal defects such as ASD, VSD, or PDA.',
      'Patients declined for open surgery due to frailty.',
      'Structural disease confirmed on echocardiography.',
    ],
    image: '/assets/procedures/structural-heart-treatment.gif',
    alt: 'Catheter delivering a structural heart device to the heart',
  },
  {
    slug: 'orbital-atherectomy',
    title: 'Orbital Atherectomy',
    eyebrow: 'INTERVENTION',
    tagline: 'Orbiting crown technology sands calcified plaque into microscopic dust.',
    summary:
      'Orbital atherectomy for calcified disease using a rotating crown that sands plaque into dust.',
    overview:
      'Orbital atherectomy uses a spinning crown that orbits the vessel, differentially abrading calcified plaque while preserving healthy tissue. Multiple progressive passes enlarge the lumen, preparing heavily calcified segments for ballooning and stenting.',
    details: [
      'Orbiting crown with differential tissue ablation.',
      'Progressive lumen expansion over multiple passes.',
      'Combination with balloon and stent revascularization.',
      'Used in peripheral and selected coronary lesions.',
    ],
    benefits: [
      'Treats calcified plaque ordinary balloons cannot.',
      'Preserves healthy vessel wall tissue.',
      'Facilitates complete, symmetric stent expansion.',
      'Minimally invasive with a quick recovery.',
    ],
    recommendedFor: [
      'Peripheral arterial calcification.',
      'Calcified coronary lesions.',
      'Under-expanded stents due to heavy calcium.',
      'Patients with extensive vascular calcification.',
    ],
    image: '/assets/procedures/orbital-atherectomy.gif',
    alt: 'Orbital atherectomy crown polishing calcified plaque within an artery',
    featured: false,
  },
  {
    slug: 'mitraclip-teer',
    title: 'MitraClip (TEER)',
    eyebrow: 'STRUCTURAL',
    tagline: 'Fixing a leaky mitral valve through a catheter with no surgery required.',
    summary:
      'Transcatheter edge-to-edge repair (TEER) for significant mitral regurgitation without open-heart surgery.',
    overview:
      'The MitraClip device captures the leaky mitral leaflets edge-to-edge, dramatically reducing regurgitation. Delivered through the femoral vein under 3D echo guidance, it provides a proven minimally invasive option for patients too high-risk for valve surgery.',
    details: [
      'Transseptal access guided by echocardiography.',
      'Edge-to-edge leaflet approximation with the clip.',
      'Sequential clips for optimal leak reduction.',
      'Minimally invasive via a small groin puncture.',
    ],
    benefits: [
      'Reduces severe mitral regurgitation substantially.',
      'Improves breathlessness and heart-failure symptoms.',
      'No chest incision and a short hospital stay.',
      'An option for patients declined for valve surgery.',
    ],
    recommendedFor: [
      'Functional or degenerative mitral regurgitation.',
      'Symptomatic patients with high surgical risk.',
      'Severe MR with heart failure.',
      'Prior mitral surgery requiring further repair.',
    ],
    image: '/assets/procedures/mitraclip-teer.gif',
    alt: 'MitraClip device attaching the mitral valve leaflets edge-to-edge',
    featured: false,
  },
  {
    slug: 'dvt-penumbra-treatment',
    title: 'DVT & Penumbra Treatment',
    eyebrow: 'VASCULAR',
    tagline: 'Clot removal and vein restoration for deep vein thrombosis.',
    summary:
      'Mechanical thrombectomy and catheter-directed therapy for DVT, preserving vein function.',
    overview:
      'Deep vein thrombosis (DVT) treatment combines anticoagulation with catheter-directed clot removal using aspiration or penetration-and-aspiration devices. Prompt mechanical clearance reduces swelling, restores vein patency, and protects long-term valve function.',
    details: [
      'Catheter-directed thrombolysis or aspiration thrombectomy.',
      'Venogram-guided clot mapping.',
      'Pharmacomechanical devices including Penumbra aspiration.',
      'Post-procedure compression and follow-up imaging.',
    ],
    benefits: [
      'Rapid relief of leg swelling and pain.',
      'Preserves deep-vein valve function.',
      'Reduces the risk of post-thrombotic syndrome.',
      'Prevents clot propagation and pulmonary embolism.',
    ],
    recommendedFor: [
      'Acute proximal deep vein thrombosis.',
      'Extensive iliofemoral clot.',
      'Persistent symptoms despite anticoagulation.',
      'Phlegmasia or a threatened limb.',
    ],
    image: '/assets/procedures/dvt-penumbra-treatment.gif',
    alt: 'Catheter performing mechanical thrombectomy within a deep leg vein',
    featured: false,
  },
];

export function getProcedureBySlug(slug: string): Procedure | undefined {
  return procedures.find((p) => p.slug === slug);
}
