/**
 * Every product image the site shows, with its pixel size (so the page reserves the
 * space and nothing shifts while it loads) and its alt text.
 *
 * - screens/demo: captured from the public demo hospital (try.flowtra.app) at 2x,
 *   cropped to the panel shown and saved as WebP; no cursor, no tenant name, invented
 *   patients only.
 * - screens/v2: stills from the recorded demo videos (privacy-cleared, invented
 *   patients, no cursor). The HIS screens are not reachable from the public demo
 *   account; RI stills taken from the video use the payer-neutral wording, which the
 *   earlier demo captures predate.
 *
 * Never add a screen that shows developer wording, a real hospital, patient or staff
 * name, or a tenant name.
 */
export type Screen = { src: string; width: number; height: number; alt: string };

export const SCREENS = {
  deskAttention: {
    src: "/screens/demo/demo_attention.webp",
    width: 1240,
    height: 653,
    alt: "Flowtra insurance desk home: 'Needs attention', with claims ranked Critical and High, such as an approval below the expected bill, each with an Act button.",
  },
  deskHome: {
    src: "/screens/demo/demo_home.webp",
    width: 1200,
    height: 1510,
    alt: "Flowtra insurance desk home: a 'Needs attention' list of claims ranked Critical and High, each with an Act button, above tiles for active cases, urgent queries, unlinked queries and the amount still stuck with payers.",
  },
  claims: {
    src: "/screens/demo/demo_claims.webp",
    width: 1700,
    height: 980,
    alt: "The claims list: each claim's story in plain words, the amount at risk, how long it has waited, and an Open claim link.",
  },
  caseFile: {
    src: "/screens/v2/ri_case_file.png",
    width: 1060,
    height: 1050,
    alt: "A case file with Pre-auth, Enhancement, Query reply and Claim steps, a to-do list sorted into 'Fix before submitting', 'Likely insurer query' and 'More coverage', and a pre-auth panel that prepares a draft on the payer portal for staff to submit.",
  },
  preauthDraft: {
    src: "/screens/v2/ri_preauth_save_draft.png",
    width: 1110,
    height: 688,
    alt: "The pre-auth draft dialog, step 4 of 4: 'Save the draft'. It says nothing is sent to the insurer; you check the draft on the payer portal and submit it there.",
  },
  admissionLanes: {
    src: "/screens/v2/his_ch09_admission_lanes.png",
    width: 1046,
    height: 308,
    alt: "An admission in progress: lanes for bed, room ready, ward, money and transport, each showing its status and time.",
  },
  beforePatientLeaves: {
    src: "/screens/v2/his_ch23_before_patient_leaves.png",
    width: 1046,
    height: 621,
    alt: "A patient's stay page after the fit mark: three items before the patient leaves (discharge summary, final bill, insurer's final approval), each naming the desk that clears it.",
  },
  readinessList: {
    src: "/screens/v2/his_ch23_readiness_list.png",
    width: 1046,
    height: 331,
    alt: "Before the patient leaves: three items still to clear, each naming the desk that clears it.",
  },
  ownersDay: {
    src: "/screens/v2/his_ch20_owners_day.png",
    width: 1078,
    height: 678,
    alt: "The owner's day page: days not yet reviewed, items that involve the reviewer, money reversed or gaps in control, and UPI payments by cashier.",
  },
} satisfies Record<string, Screen>;
