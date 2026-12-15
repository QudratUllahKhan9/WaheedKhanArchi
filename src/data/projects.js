// Project text lives here. Pictures come from images.json (see tools/build_images.py).
import images from './images.json'

const p = (slug, name, place, year, category, service, summary, extra = {}) => ({
  slug, name, place, year, category, service, summary,
  images: images[slug], cover: images[slug][0], ...extra
})

export const projects = [
  p('zahid-residence', 'Zahid Residence', 'Gulberg Green, Islamabad', '2022', 'Architecture', 'Architectural design',
    'A family house with deep planted terraces, stone and timber on the street side, and a water edge at the boundary.'),
  p('paf-library', 'PAF E-9 Library', 'Islamabad', '2023', 'Architecture', 'Architectural design',
    'A library for the PAF E-9 campus. Tall brick fins frame the glazed entrance and shade the reading floors behind.'),
  p('paf-officers-club', 'PAF Officers Club', 'Islamabad', '2023', 'Architecture', 'Facade design concept',
    'A proposal to give the existing club a classical front, with a symmetrical elevation, columns, balustrades and a wide central stair.',
    { more: ['The brief was to make the building feel more dignified without changing how it works or its overall massing. White and soft neutral finishes sit with natural stone and planting.'] }),
  p('gh-shopping-plaza', 'GH Shopping Plaza', 'Rawalpindi', '2023', 'Architecture', 'Architectural design',
    'Shops at street level with four floors above, on a corner plot. Timber toned screens and balconies break up the long face.'),
  p('leon-terrace', 'Leon Terrace Residence', 'Winter Garden, Florida', '', 'Architecture', 'Design and drawings',
    'A two storey house under one long floating roof, with a stone core, glass balconies and a full material board and drawing set.'),
  p('wali-residence', 'Mr Wali Residence', 'Gulberg Green, Islamabad', '2021', 'Architecture', 'Architectural and facade design',
    'A contemporary family house with a composition of dark stone, warm timber and white frames, a landscaped forecourt and interiors in marble, walnut and soft light.',
    { more: ['The scope covered space planning for the ground and first floor, front and rear elevations, material selection, balcony and car porch design, landscaping, and lounge, dining and bedroom interior concepts with realistic renders.'] }),
  p('wav-villa', 'WAV Villa', 'Abu Dhabi, UAE', '2023', 'Architecture', 'Architectural and interior design',
    'A two storey villa in cream stone, black frames and timber screens, with a warm interior of lounge, kitchen, bedroom and bath.'),
  p('azj-villa', 'AZJ Villa', 'Abu Dhabi, UAE', '2023', 'Architecture', 'Architectural and interior design',
    'A contemporary villa with clean lines, curved roof edges and wide glazing, and interiors in ivory, sage green, marble and champagne gold.',
    { more: ['The scope covered exterior facades, materials and landscaping, interior design for the living areas, majlis, dining, kitchen, bedrooms, study and bathrooms, and photorealistic exterior and interior renders. The last two images are the material board and the concept note.'] }),

  p('beverly-hills-lobby', 'Beverly Hills Lobby', 'California, USA', '2025', 'Interior', 'Interior design',
    'A reception and lift lobby in veined stone, warm timber and brass, lit mostly from coves and behind the joinery.'),
  p('kensington-apartment', 'Kensington Apartment', 'Dubai, UAE', '2021', 'Interior', 'Interior design',
    'A calm apartment in pale plaster and oak. Living, dining, kitchen, bedrooms and an indoor planted court.'),
  p('manhattan-office', 'Manhattan Executive Office', 'New York, USA', '2022', 'Interior', 'Interior design',
    'A workplace with planting between the desks, timber rafts overhead and soft coloured corners for meeting and pausing.'),
  p('mayfair-penthouse', 'Mayfair Penthouse', 'Saudi Arabia', '2025', 'Interior', 'Interior design and rendering',
    'A bedroom suite in walnut and cream with deep teal accents, an arched display wall and a small seating area by the window.'),
  p('palm-residence', 'The Palm Residence', 'Dubai, UAE', '2021', 'Interior', 'Interior design',
    'A villa interior arranged around a floating stone stair with a planted bed beneath it, and a double height living room.'),

  p('five-star-hotel', 'Five Star Hotel', 'Dubai, UAE', '2024', 'BIM and 3D', 'Complete BIM package',
    'BIM for a hotel of two basements, ground floor, four upper floors and roof, with a detailed GFRC facade.',
    { drawing: true, more: ['We built architectural, structural and MEP models from IFC packages and CAD drawings, ran clash detection between disciplines and prepared construction documentation and quantities.'] }),
  p('villa-venice', 'Villa Venice', 'Dubai, UAE', '2024', 'BIM and 3D', 'Architecture and LOD 350 model',
    'Six months of design and modelling for a Venetian style estate, from the site plan to columns, cornices and fountains in GFRC.',
    { drawing: true }),
  p('neolith-facade', 'Oil Company Facade', 'Dubai, UAE', '2025', 'BIM and 3D', 'Facade design and detailing',
    'A Neolith porcelain facade developed in Revit, with parapet details, cladding sections, steel support framing and fixings.',
    { drawing: true }),
  p('amaala-triple-bay', 'AMAALA Triple Bay', 'Saudi Arabia', '2024', 'BIM and 3D', 'Architectural and structural BIM',
    'Floating pontoons and gangways for a marina, modelled at LOD 350 from IFC files and 2D drawings, with custom Revit families.',
    { drawing: true }),
  p('mittenwald-village', 'Frank Bader, Mittenwald Village', 'Mittenwald, Germany', '2025', 'BIM and 3D', 'Planning and LOD 300 model',
    'A residential scheme in the Alps with pitched roofs, terraces and a pool, taken from site layout and zoning to a Revit model.',
    { drawing: true }),
  p('kallegra', 'Kallegra', 'Dubai, UAE', '2026', 'BIM and 3D', '3D rendering',
    'Realistic images made from the client’s BIM model: the glazed atrium, the curved stair and the shared spaces around them.',
    { drawing: true }),
  p('petrofac-building', 'Petrofac Building', 'Sharjah, UAE', '2023', 'BIM and 3D', 'CAD to BIM, LOD 300',
    'Existing 2D architectural and structural drawings turned into one coordinated Revit model.',
    { drawing: true })
]

export const bySlug = (slug) => projects.find((x) => x.slug === slug)
export const categories = ['All', 'Architecture', 'Interior', 'BIM and 3D']

// Projects from the portfolio list that don't have photos on the site yet.
export const otherWork = [
  ['ARF Villa', 'Abu Dhabi', '2024'],
  ['Asim Residence', 'Islamabad', '2021'], ['Mudassir Residence', 'Islamabad', '2022'],
  ['Saad Residence', 'Islamabad', '2022'], ['Blackberry Terrace', 'Florida', '2021'], ['Ashfaq Residence', 'DHA, Pakistan', '2022'],
  ['PAF Sports Complex', 'Islamabad', '2021'], ['Westfield Retail Lounge', 'London', '2022'], ['CBRC', 'Islamabad', '2022'],
  ['Downtown Fitness Club', 'Dubai', '2024'], ['Marina Walk Retail Centre', 'Dubai', '2025'],
  ['Guzel Tower', 'Dubai', '2026'], ['Asta Tower', 'Dubai', '2026']
]
