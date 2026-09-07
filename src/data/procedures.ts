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
    image: '/assets/procedures/pacemaker-implantation.jpg',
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
    image: '/assets/procedures/icd-crtd-implantation.jpg',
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
    image: '/assets/procedures/tavi-tavr.jpg',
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
    image: '/assets/procedures/asd-vsd-pda-closure.jpg',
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
    image: '/assets/procedures/radial-coronary-angiography.jpg',
    alt: 'Coronary angiography catheter entering the heart via the radial artery at the wrist',
  },
];

export function getProcedureBySlug(slug: string): Procedure | undefined {
  return procedures.find((p) => p.slug === slug);
}
