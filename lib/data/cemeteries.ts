import type { Cemetery } from "./types";

// Seed cemeteries. Each is a real, well-known burial ground; coordinates are the
// cemetery's published location (public record). Community submissions and the
// National Cemetery Administration public-domain dataset extend this set in the
// live database; the seed below is what ships statically so every directory page
// renders without a runtime data source.

export const CEMETERIES: Cemetery[] = [
  { id: "woodlawn-elmira", name: "Woodlawn Cemetery", city: "Elmira", county: "Chemung County", state: "NY", established: "1858", lat: 42.1086, lng: -76.8205, blurb: "A rural-style garden cemetery on Elmira's west side, best known as the resting place of Mark Twain and his family." },
  { id: "mount-hope-rochester", name: "Mount Hope Cemetery", city: "Rochester", county: "Monroe County", state: "NY", established: "1838", lat: 43.1268, lng: -77.6207, blurb: "One of the first municipal Victorian cemeteries in the United States, holding the graves of Susan B. Anthony and Frederick Douglass." },
  { id: "west-cemetery-amherst", name: "West Cemetery", city: "Amherst", county: "Hampshire County", state: "MA", established: "1730", lat: 42.3771, lng: -72.5215, blurb: "Amherst's oldest burying ground and the location of the Dickinson family plot, where poet Emily Dickinson is buried." },
  { id: "westminster-burying-ground", name: "Westminster Hall and Burying Ground", city: "Baltimore", county: "Baltimore City", state: "MD", established: "1786", lat: 39.2904, lng: -76.6235, blurb: "A historic churchyard in downtown Baltimore, site of the grave and monument of Edgar Allan Poe." },
  { id: "arlington-national", name: "Arlington National Cemetery", city: "Arlington", county: "Arlington County", state: "VA", established: "1864", lat: 38.8783, lng: -77.0687, blurb: "The United States' most prominent military cemetery, with more than 400,000 burials including presidents, justices and service members." },
  { id: "westwood-village", name: "Westwood Village Memorial Park", city: "Los Angeles", county: "Los Angeles County", state: "CA", established: "1905", lat: 34.0586, lng: -118.4408, blurb: "A small memorial park behind Wilshire Boulevard, resting place of many entertainers and writers including Marilyn Monroe and Ray Bradbury." },
  { id: "gate-of-heaven-hawthorne", name: "Gate of Heaven Cemetery", city: "Hawthorne", county: "Westchester County", state: "NY", established: "1917", lat: 41.1043, lng: -73.7951, blurb: "A Catholic cemetery in Westchester County, where baseball legend Babe Ruth is buried." },
  { id: "fort-hill-auburn", name: "Fort Hill Cemetery", city: "Auburn", county: "Cayuga County", state: "NY", established: "1851", lat: 42.9237, lng: -76.5755, blurb: "A garden cemetery built on a former Native American council ground, resting place of Harriet Tubman and William H. Seward." },
  { id: "oak-ridge-springfield", name: "Oak Ridge Cemetery", city: "Springfield", county: "Sangamon County", state: "IL", established: "1855", lat: 39.8233, lng: -89.6553, blurb: "Home to the Lincoln Tomb, the burial place of President Abraham Lincoln and his family — one of the most-visited cemeteries in the country." },
  { id: "sleepy-hollow-concord", name: "Sleepy Hollow Cemetery", city: "Concord", county: "Middlesex County", state: "MA", established: "1855", lat: 42.4639, lng: -71.3447, blurb: "Concord's literary cemetery, whose Authors Ridge holds Emerson, Thoreau, Hawthorne and Louisa May Alcott." },
  { id: "green-wood-brooklyn", name: "Green-Wood Cemetery", city: "Brooklyn", county: "Kings County", state: "NY", established: "1838", lat: 40.6579, lng: -73.9941, blurb: "A National Historic Landmark garden cemetery in Brooklyn with nearly 600,000 burials, from Leonard Bernstein to Jean-Michel Basquiat." },
  { id: "mount-auburn-cambridge", name: "Mount Auburn Cemetery", city: "Cambridge", county: "Middlesex County", state: "MA", established: "1831", lat: 42.3709, lng: -71.1448, blurb: "America's first garden cemetery and an arboretum, resting place of Longfellow, Winslow Homer and Charles Sumner." },
  { id: "graceland-memphis", name: "Graceland — Meditation Garden", city: "Memphis", county: "Shelby County", state: "TN", established: "1957", lat: 35.0461, lng: -90.0237, blurb: "The Meditation Garden at Graceland, where Elvis Presley and members of his family are buried." },
  { id: "hollywood-forever", name: "Hollywood Forever Cemetery", city: "Los Angeles", county: "Los Angeles County", state: "CA", established: "1899", lat: 34.0901, lng: -118.3192, blurb: "A landmark cemetery beside the Paramount lot, resting place of early film pioneers and musicians from Cecil B. DeMille to Johnny Ramone." },
  { id: "monticello-graveyard", name: "Monticello Cemetery", city: "Charlottesville", county: "Albemarle County", state: "VA", established: "1773", lat: 38.0078, lng: -78.4536, blurb: "The Jefferson family graveyard at Monticello, where Thomas Jefferson is buried beneath his self-written obelisk." },
  { id: "mount-vernon-tomb", name: "Mount Vernon — Washington Tomb", city: "Mount Vernon", county: "Fairfax County", state: "VA", established: "1831", lat: 38.7076, lng: -77.0855, blurb: "The brick tomb on the Mount Vernon estate holding President George Washington and Martha Washington." },
  { id: "hermitage-nashville", name: "The Hermitage Garden", city: "Nashville", county: "Davidson County", state: "TN", established: "1828", lat: 36.2144, lng: -86.6105, blurb: "The garden tomb at Andrew Jackson's Hermitage estate, resting place of the seventh president and Rachel Jackson." },
  { id: "princeton-cemetery", name: "Princeton Cemetery", city: "Princeton", county: "Mercer County", state: "NJ", established: "1757", lat: 40.3535, lng: -74.6630, blurb: "Often called the 'Westminster Abbey of the United States', holding President Grover Cleveland, Aaron Burr, and mathematicians von Neumann and Gödel." },
  { id: "forest-lawn-glendale", name: "Forest Lawn Memorial Park", city: "Glendale", county: "Los Angeles County", state: "CA", established: "1906", lat: 34.1247, lng: -118.2436, blurb: "The original Forest Lawn, a sprawling memorial park in the Hollywood Hills, resting place of Walt Disney, Clark Gable and Jean Harlow." },
];

const BY_ID = new Map(CEMETERIES.map((c) => [c.id, c]));
export const cemeteryById = (id: string) => BY_ID.get(id);
