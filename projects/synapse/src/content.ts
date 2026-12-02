export type Project = {
  slug: string
  title: string
  category: string
  year: string
  lede: string
  sections: { heading: string; body: string }[]
  facts: [string, string][]
}

export const PROJECTS: Project[] = [
  {
    slug: 'parallax',
    title: 'PARALLAX',
    category: 'Experimental Digital Identity',
    year: '2025',
    lede: 'A generative identity built on one rule: the mark is never seen from the same position twice.',
    sections: [
      {
        heading: 'Premise',
        body: 'PARALLAX imagines the identity of a travelling architecture biennale that changes city every edition. Instead of a fixed logo, the identity is a spatial system: a stack of planes whose stripes, spacing and depth shift with the viewer. Read it head-on and the letters lock into place. Move a little and they slide apart into pattern.',
      },
      {
        heading: 'System',
        body: 'Every application, from the poster to the ticket QR code, is drawn by one parametric engine. Its inputs are the viewing angle, the distance and the host city\'s street grid. Six layered planes carry op-art stripes at different frequencies. Their interference produces moiré that works as a secondary typeface, so the identity reads as kinetic type even in print.',
      },
      {
        heading: 'Motion',
        body: 'On screen the planes respond to pointer and gyroscope input with true parallax. Each layer moves at a speed set by its depth, and nothing is keyframed. Motion only happens when someone moves, which keeps the system quiet in a crowded visual landscape.',
      },
      {
        heading: 'Outcome',
        body: 'The concept includes a monochrome palette with no brand colour, a modular grid shared by print and digital, a web-based poster generator, and a spatial installation for the opening night where visitors walk through the logo at full scale.',
      },
    ],
    facts: [
      ['Discipline', 'Identity system, kinetic typography'],
      ['Format', 'Generative engine, print, spatial'],
      ['Status', 'Fictional concept project'],
    ],
  },
  {
    slug: 'chromatic',
    title: 'CHROMATIC',
    category: 'Interactive Art Installation',
    year: '2026',
    lede: 'One white light, split by computational materials into spectra that visitors bend with their bodies.',
    sections: [
      {
        heading: 'Premise',
        body: 'CHROMATIC is a dark room with a single beam of white light and a field of suspended membranes. Each membrane is a simulated thin film whose thickness changes in real time. The colour you see depends on where you stand, so two people side by side never see the same room.',
      },
      {
        heading: 'Material',
        body: 'Inside the room, the work uses dichroic glass, coated polymer sheets and projected interference patterns. Its digital twin uses a physically based thin-film model running on the GPU, with wavelength-dependent refraction to split the beam into a measured spectrum rather than a painted gradient.',
      },
      {
        heading: 'Interaction',
        body: 'Depth sensors track the positions of visitors and use them to change film thickness and the angle of the beam. Slow movement shifts colour gradually across the room. Quick gestures send interference fringes rippling through every membrane. The sound score is generated from the same spectral data, so the hue you see and the pitch you hear always match.',
      },
      {
        heading: 'Outcome',
        body: 'Proposed for a 14-metre gallery, the installation is designed to run unattended through a full season, with a browser edition that turns a phone camera into a pocket spectrometer.',
      },
    ],
    facts: [
      ['Discipline', 'Installation, real-time rendering, sound'],
      ['Format', 'Physical room and browser edition'],
      ['Status', 'Fictional concept project'],
    ],
  },
  {
    slug: 'form-zero',
    title: 'FORM / ZERO',
    category: 'Computational Design',
    year: '2026',
    lede: 'A procedural system that grows architectural form from constraints instead of drawings.',
    sections: [
      {
        heading: 'Premise',
        body: 'FORM / ZERO starts from an empty site and a list of constraints: a boundary, a sun path, a structural limit and a programme of rooms. From these the system grows continuous surfaces, like ribbons of terrain, roofs and walls in one gesture, and keeps every version it rejects.',
      },
      {
        heading: 'Method',
        body: 'A scalar field is shaped by the constraints and then contoured into buildable bands. Each band is checked for daylight, span and circulation, and the field is relaxed again. The process runs until the form settles. Changing a single constraint makes it flow into a new equilibrium rather than resetting.',
      },
      {
        heading: 'Interface',
        body: 'Designers work with the system the way they would with a material. They pull on a contour, pin a room, or lower the budget and watch the surface respond. Every state can be exported as a model, a drawing set or a printable relief.',
      },
      {
        heading: 'Outcome',
        body: 'The concept is presented as a monochrome atlas of 400 generated forms, a live sculpting tool, and a series of plaster reliefs cast directly from the field.',
      },
    ],
    facts: [
      ['Discipline', 'Computational design, tooling'],
      ['Format', 'Generative tool, atlas, reliefs'],
      ['Status', 'Fictional concept project'],
    ],
  },
]

export const CHAPTERS = ['Perception', 'Distortion', 'Dimensions', 'Selected Works', 'Beyond']
export const CONFIGS = ['Interlock', 'Fold', 'Impossible']
