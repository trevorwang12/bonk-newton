// Each line has a reference slug, prompt, four options (correct first), and explanation.
// Append only: line order within each section determines shared URLs.
const sets = {
Space:`
@mercury|Which planet races around the Sun in just 88 Earth days?|Mercury|Mars|Venus|Saturn|Mercury follows the shortest planetary orbit and travels at about 47 km per second.
@mercury|How many moons orbit Mercury?|None|One|Two|Four|Mercury and Venus are the only planets in our solar system without natural satellites.
@mercury|Where does Mercury hide water ice?|Polar craters|Cloud tops|Its core|Equatorial dunes|Sunlight never reaches the floors of some deep craters near Mercury’s poles.
@mercury|Which planet is smaller than Jupiter’s moon Ganymede?|Mercury|Mars|Venus|Earth|Mercury is smaller across than Ganymede but packs in more mass.
@mercury|How long is sunrise to sunrise on Mercury in Earth days?|176|44|88|365|Mercury rotates three times for every two trips around the Sun.
@venus|What fills the clouds of Venus with corrosive droplets?|Sulfuric acid|Liquid iron|Salt water|Methane|Sulfuric acid droplets form a bright cloud blanket that reflects sunlight.
@venus|Which planet comes closest to Earth in size?|Venus|Mars|Neptune|Mercury|Venus is only about 5% smaller in diameter than Earth.
@venus|On Venus, surface air pressure resembles the pressure where on Earth?|Deep underwater|At sea level|On Everest|In orbit|Standing on Venus would feel roughly like being 900 meters underwater.
@earth|Which planet gave us the unit called an astronomical unit?|Earth|Mars|Jupiter|Saturn|One AU is about 150 million kilometers, roughly the average Earth–Sun distance.
@earth|What causes Earth’s seasons?|Axial tilt|Moon phases|Solar flares|Ocean tides|As Earth orbits, its tilted axis changes the angle and duration of sunlight in each hemisphere.
@earth|Which two metals dominate Earth’s core?|Iron and nickel|Gold and silver|Tin and lead|Copper and zinc|The solid inner core sits inside a layer of liquid metal.
@moon|Why do we always see roughly the same side of the Moon?|Synchronous spin|No rotation|Earth’s shadow|Cloud cover|The Moon turns once on its axis in the time it takes to orbit Earth.
@moon|What are the Moon’s dark plains called maria made of?|Solidified lava|Liquid water|Coal|Volcanic ash only|Early observers mistook these ancient basalt plains for seas.
@moon|How fast does the Moon drift away from Earth each year?|About 4 cm|About 4 m|About 4 km|About 4 mm|Laser measurements show that the lunar orbit slowly expands.
@moon|What most likely supplied material for the Moon?|A giant impact|A solar flare|A comet tail|A supernova|A collision between young Earth and another body likely sent debris into orbit.
@mars|What is Valles Marineris on Mars?|A canyon system|An ice cap|A crater lake|A volcano|This enormous canyon system stretches roughly 4,000 kilometers.
@mars|What is a sol on Mars?|A solar day|A dust storm|A season|A moon|A Martian sol lasts about 24 hours and 39 minutes.
@mars|Which Martian moon is slowly spiraling inward?|Phobos|Deimos|Titan|Triton|Phobos may eventually break apart or crash into Mars.
@mars|What makes up most of the thin Martian atmosphere?|Carbon dioxide|Nitrogen|Oxygen|Methane|The air on Mars is rich in carbon dioxide but has very little pressure.
@jupiter|Which planet could fit more than 1,300 Earths by volume?|Jupiter|Saturn|Neptune|Uranus|Jupiter is about eleven Earth diameters across.
@jupiter|What are Jupiter’s pale cloud bands called?|Zones|Belts|Rifts|Rings|Light zones alternate with darker belts as winds race around Jupiter.
@jupiter|How long is a year on Jupiter in Earth years?|About 12|About 2|About 29|About 84|Jupiter spins quickly but has a long path around the Sun.
@jupiter|Which pair of gases makes up most of Jupiter?|Hydrogen and helium|Oxygen and nitrogen|Argon and neon|Oxygen and ozone|Jupiter’s main ingredients are similar to the Sun’s.
@saturn|Which planet has an average density lower than water?|Saturn|Jupiter|Uranus|Neptune|Saturn’s enormous volume and light gases bring its average density below 1 gram per cubic centimeter.
@saturn|What makes up most of Saturn’s bright rings?|Water ice|Iron|Silicate dust|Frozen methane|Countless icy particles orbit Saturn independently.
@saturn|What shape is the jet stream around Saturn’s north pole?|Hexagon|Triangle|Square|Pentagon|A six-sided wind pattern surrounds Saturn’s north polar region.
@saturn|Which gap separates Saturn’s A and B rings?|Cassini Division|Kuiper Belt|Roche limit|Van Allen belt|The Cassini Division is thousands of kilometers wide.
@saturn|One Saturn year lasts roughly how many Earth years?|29|12|84|165|A person could turn 29 on Earth before celebrating a first birthday on Saturn.
@uranus|Which planet rolls around the Sun almost on its side?|Uranus|Neptune|Mars|Saturn|Uranus has an axial tilt of about 98 degrees.
@uranus|Which gas absorbs red light and helps give Uranus its color?|Methane|Oxygen|Helium|Argon|Methane absorbs red wavelengths, leaving more blue and green light to escape.
@uranus|Who identified Uranus as a new planet in the 1780s?|William Herschel|Galileo|Johannes Kepler|Edwin Hubble|Herschel first thought the object he spotted in 1781 might be a comet.
@uranus|How long is one season on Uranus in Earth years?|About 21|About 7|About 42|About 84|A year on Uranus lasts 84 Earth years, making each season about two decades long.
@neptune|Which planet has the fastest measured winds in our solar system?|Neptune|Mercury|Earth|Venus|Neptune’s winds can exceed 2,000 kilometers per hour.
@neptune|Which planet was located using predictions from orbital mathematics in 1846?|Neptune|Mars|Saturn|Uranus|Unexpected changes in the orbit of Uranus pointed to the gravity of another planet.
@neptune|Which major moon orbits Neptune backward relative to its spin?|Triton|Titan|Io|Europa|Triton’s retrograde orbit suggests Neptune captured it.
@neptune|Which planet has completed just one orbit since its 1846 discovery as of 2026?|Neptune|Uranus|Saturn|Jupiter|Neptune took about 165 Earth years to return to its discovery position in 2011.
Pluto|What is Pluto’s largest moon?|Charon|Styx|Nix|Hydra|Charon is roughly half as wide as Pluto, unusually large for a moon.
Pluto|Which spacecraft flew past Pluto in 2015?|New Horizons|Voyager 1|Cassini|Juno|New Horizons sent back close views of a bright heart-shaped region on Pluto.
Pluto|What is the bright heart on Pluto called?|Tombaugh Regio|Mare Imbrium|Olympus Mons|Great Dark Spot|The region honors Clyde Tombaugh, who discovered Pluto in 1930.
Ceres_(dwarf_planet)|Which dwarf planet lives in the main asteroid belt?|Ceres|Pluto|Eris|Makemake|Ceres orbits between Mars and Jupiter and was the first asteroid discovered.
Asteroid_belt|Where is the main asteroid belt?|Mars to Jupiter|Earth to Mars|Venus to Earth|Saturn to Uranus|Most known asteroids follow orbits in the broad gap between Mars and Jupiter.
Comet|Which way does a comet’s ion tail point?|Away from the Sun|Toward the Sun|Always north|Along its orbit|The solar wind sweeps electrically charged particles away from the Sun.
Meteorite|What do we call a space rock that survives its fall to the ground?|Meteorite|Meteor|Solar flare|Nebula|A meteor is the streak of light. A solid fragment that lands is a meteorite.
Halley's_Comet|How often does Halley’s Comet return to the inner solar system?|About 76 years|Every year|About 12 years|About 500 years|Halley last passed close to the Sun in 1986 and is expected back in 2061.
Io_(moon)|Which moon is the most volcanically active world in our solar system?|Io|Titan|Triton|Callisto|Tidal flexing inside Io generates heat that feeds hundreds of volcanoes.
Europa_(moon)|What probably lies beneath Europa’s icy shell?|A salty ocean|An empty cavity|A gas layer|A second moon|Magnetic measurements support the idea of electrically conductive salt water beneath the ice.
Titan_(moon)|What flows through rivers on Saturn’s moon Titan?|Liquid methane|Molten iron|Liquid helium|Sulfuric acid|On frigid Titan, hydrocarbons can fall as rain and collect in lakes.
Enceladus|From which moon do plumes feed Saturn’s E ring?|Enceladus|Titan|Mimas|Rhea|Jets escaping from cracks near its south pole deliver tiny ice grains to space.
@sun|Which layer is the visible surface of the Sun?|Photosphere|Corona|Core|Radiative zone|Most visible sunlight escapes from the photosphere.
@sun|What is the Sun’s outer atmosphere called?|Corona|Mantle|Crust|Troposphere|During totality the Moon blocks the bright solar disk, revealing the faint corona.
@sun|What is the stream of charged particles from the Sun called?|Solar wind|Dark energy|Cosmic dust|Zodiacal light|The solar wind carries particles and magnetic fields through the solar system.
@sun|About how long is the Sun’s cycle of magnetic activity?|11 years|1 year|100 years|27 days|Sunspot counts rise and fall over a cycle that averages about eleven years.
Light-year|What does a light-year measure?|Distance|Time|Brightness|Speed|Light travels about 9.46 trillion kilometers in a year in vacuum.
Proxima_Centauri|Which star is closest to the Sun?|Proxima Centauri|Sirius|Vega|Polaris|This faint red dwarf is about 4.24 light-years away.
Sirius|What is the brightest star in Earth’s night sky?|Sirius|Vega|Polaris|Betelgeuse|Sirius is a binary system that includes a faint white dwarf companion.
Milky_Way|What type of galaxy is the Milky Way?|Barred spiral|Elliptical|Irregular|Ring|Stars in the central bar sit inside a disk with spiral arms.
Sagittarius_A*|What lies at the heart of the Milky Way at Sagittarius A*?|A black hole|A planet|A comet|A white dwarf|This central object has a mass of roughly four million Suns.
Supernova|What do astronomers call a powerful stellar explosion that can rival a galaxy in brightness?|Supernova|Equinox|Transit|Pulsar|A massive star’s collapsing core can trigger a supernova.
Neutron_star|What is a pulsar usually made from?|A neutron star|A red giant|A brown dwarf|A gas planet|As the star spins, beams of radiation sweep past us like a lighthouse.
Solar_eclipse|During a solar eclipse, what passes between Earth and the Sun?|The Moon|Mars|Jupiter|Earth’s shadow|A solar eclipse happens at new moon when the alignment is just right.
Lunar_eclipse|What casts the shadow during a lunar eclipse?|Earth|The Moon|Venus|Mars|At full moon, the Moon can pass through Earth’s shadow and turn reddish.
International_Space_Station|About how often does the ISS orbit Earth?|90 minutes|12 hours|24 hours|One week|A crew aboard the station can see roughly 16 sunrises a day.
Hubble_Space_Telescope|Which space telescope launched aboard Discovery in 1990?|Hubble|Kepler|Spitzer|Chandra|Astronauts later visited Hubble on five servicing missions.
James_Webb_Space_Telescope|What color is the thin coating on Webb’s primary mirror?|Gold|Silver|Black|White|A tiny layer of gold helps the telescope reflect infrared light.
Voyager_1|Which spacecraft first entered interstellar space?|Voyager 1|Pioneer 10|New Horizons|Galileo|Voyager 1 crossed the heliopause in 2012, well beyond the planets.
`,
Science:`
Absolute_zero|What is absolute zero on the Celsius scale?|−273.15 °C|−100 °C|0 °C|−459.67 °C|The Kelvin scale begins at absolute zero, the lower limit of thermodynamic temperature.
Kelvin|Which temperature unit needs no degree sign?|Kelvin|Celsius|Fahrenheit|Rankine|The SI symbol for the kelvin is simply K.
Pascal_(unit)|Which unit measures pressure?|Pascal|Watt|Tesla|Volt|One pascal is one newton of force spread over a square meter.
Watt|What does a watt measure?|Power|Energy|Voltage|Charge|One watt means one joule of energy transferred each second.
Hertz|A tuning fork vibrates 440 times a second. What is its frequency?|440 Hz|44 Hz|880 Hz|220 Hz|The hertz counts complete cycles per second.
Ampere|Which quantity do we measure in amperes?|Electric current|Resistance|Voltage|Capacitance|A current of one ampere carries one coulomb of charge per second.
Ohm|Which Greek letter stands for the ohm?|Ω|π|Δ|λ|The uppercase omega represents the SI unit of electrical resistance.
Speed_of_light|How fast does light travel in vacuum, approximately?|300,000 km/s|340 m/s|30,000 km/s|3,000 km/s|The speed of light in vacuum is exactly 299,792,458 meters per second.
Sound|Where would a ringing bell have no medium to carry its sound?|A vacuum|Water|Steel|Air|Sound needs particles to pass on a vibration. Light can cross empty space.
Doppler_effect|Why does an ambulance siren drop in pitch as it passes?|Doppler effect|Refraction|Diffraction|Polarization|A receding sound source sends wave crests that reach you farther apart.
Refraction|Why does a straw look bent at the waterline?|Refraction|Magnetism|Diffusion|Convection|Light changes direction as it crosses at an angle between water and air.
Rainbow|Which color is on the outside of a primary rainbow?|Red|Violet|Green|Blue|Water droplets bend different wavelengths by slightly different amounts.
Rayleigh_scattering|What makes a clear daytime sky look blue?|Scattering|Reflection by seas|Ozone emission|Cloud shadows|Air molecules scatter short visible wavelengths more strongly than red light.
Infrared|Which radiation lies just beyond the red end of visible light?|Infrared|Ultraviolet|X-rays|Gamma rays|Warm objects emit infrared radiation that thermal cameras can detect.
Ultraviolet|Which invisible rays from the Sun can cause sunburn?|Ultraviolet|Radio waves|Microwaves|Infrared only|UV photons carry more energy than visible light photons.
Electromagnetic_spectrum|Which waves have the longest wavelengths on this list?|Radio waves|X-rays|Visible light|Gamma rays|Some radio wavelengths stretch for kilometers while visible wavelengths span nanometers.
Archimedes%27_principle|What determines the buoyant force on an immersed object?|Displaced fluid weight|Object color|Container width|Surface texture|A floating ship displaces water equal in weight to the ship.
Inertia|Which property measures a body’s resistance to acceleration?|Inertial mass|Volume|Speed|Temperature|More mass requires more net force to produce the same acceleration.
Pendulum|How can you slow the small swings of a simple pendulum?|Lengthen it|Shorten it|Add mass|Paint it|A pendulum four times as long takes twice as long per swing cycle.
Lever|What is a lever’s pivot point called?|Fulcrum|Pulley|Piston|Axle load|A longer lever arm lets the same force produce more turning effect.
Evaporation|Why can sweat cool your skin?|Evaporation|Freezing|Condensation|Melting|Water takes energy from its surroundings as it turns into vapor.
Sublimation_(phase_transition)|Dry ice turns directly into gas. What is that called?|Sublimation|Boiling|Condensation|Deposition|Solid carbon dioxide skips the liquid phase at normal atmospheric pressure.
Water|At what temperature is pure liquid water densest at normal pressure?|About 4 °C|0 °C|25 °C|100 °C|Below about 4 °C, cooling water starts to expand.
Ice|Why does ordinary ice float on liquid water?|Lower density|Higher density|Salt content|Magnetic repulsion|Hydrogen bonds hold molecules in a more open structure when water freezes.
Surface_tension|What helps a water strider stand on a pond?|Surface tension|Air pressure alone|Static charge|Photosynthesis|The insect’s water-repellent legs spread its weight without breaking the surface.
Capillary_action|What pulls water up the tiny gaps in a paper towel?|Capillary action|Gravity alone|Electrolysis|Radiation|Attraction between water and fibers helps liquid climb through narrow spaces.
PH|Which pH is most acidic?|2|5|7|10|A drop of one pH unit means a tenfold rise in hydrogen ion activity.
Sodium_chloride|Which chemical formula belongs to table salt?|NaCl|KCl|NaOH|CaCO₃|Table salt forms a crystal lattice of sodium and chloride ions.
Carbon|What element makes up both diamond and graphite?|Carbon|Silicon|Iron|Sulfur|The same atoms form rigid networks in diamond and sliding layers in graphite.
Gold|Which element takes its symbol from the Latin word aurum?|Gold|Silver|Copper|Iron|Au comes from aurum. Silver’s Ag comes from argentum.
Mercury_(element)|Which metal is liquid at 20 °C?|Mercury|Gallium|Aluminum|Tin|Mercury freezes at about −39 °C. Gallium melts just above room temperature.
Helium|Which element was detected in sunlight before it was found on Earth?|Helium|Oxygen|Hydrogen|Neon|An unfamiliar line in the Sun’s spectrum in 1868 pointed to a new element.
Hydrogen|What is the lightest chemical element?|Hydrogen|Helium|Lithium|Oxygen|The most common hydrogen nucleus consists of just one proton.
Atomic_number|What determines an element’s atomic number?|Protons|Neutrons|Outer electrons|Chemical bonds|Changing the proton count changes the identity of the element.
Isotope|What differs between carbon-12 and carbon-14 atoms?|Neutron count|Proton count|Element name|Atomic number|Both have six protons. Carbon-14 carries two extra neutrons.
Electron|Which particle has a negative electric charge?|Electron|Proton|Neutron|Photon|An electron’s charge is equal in magnitude and opposite in sign to a proton’s.
Catalysis|What speeds up a reaction without being consumed overall?|Catalyst|Fuel|Product|Solvent only|A catalyst provides an alternative reaction pathway with a lower energy barrier.
Rust|Which metal forms rust in the familiar chemical sense?|Iron|Copper|Silver|Gold|Water and oxygen help iron form the compounds we call rust.
Ozone|How many oxygen atoms make up an ozone molecule?|Three|One|Two|Four|Ozone is O₃. Ordinary oxygen gas is mostly O₂.
Photosynthesis|Where does the oxygen released by plants during photosynthesis come from?|Water|Carbon dioxide|Soil minerals|Sugar|Light-driven reactions split water molecules and release oxygen.
Chlorophyll|What pigment gives most leaves their green color?|Chlorophyll|Melanin|Hemoglobin|Keratin|Chlorophyll absorbs red and blue light more readily than green light.
Mitochondrion|Which cell structures make much of our ATP using oxygen?|Mitochondria|Ribosomes|Lysosomes|Centrioles|Mitochondria use energy from food to build ATP, a molecule that powers cellular work.
DNA|Which DNA base pairs with adenine?|Thymine|Guanine|Cytosine|Uracil|In ordinary double-stranded DNA, A pairs with T and G pairs with C.
Ribosome|Which cellular machines assemble proteins?|Ribosomes|Vacuoles|Lysosomes|Centrioles|Ribosomes read RNA instructions and join amino acids in order.
Red_blood_cell|What do mature human red blood cells lack?|A nucleus|A membrane|Hemoglobin|Water|Losing the nucleus frees space for oxygen-carrying hemoglobin.
Human_heart|How many chambers does a typical human heart have?|Four|Two|Three|Six|Two atria receive blood and two ventricles pump it out.
Femur|Which is the longest bone in the human body?|Femur|Tibia|Humerus|Radius|The thigh bone connects the hip to the knee.
Stapes|Where is the smallest bone in the human body?|Middle ear|Wrist|Nose|Little toe|The stapes transmits vibrations from the middle ear to the inner ear.
Iris_(anatomy)|Which colored part of the eye controls pupil size?|Iris|Cornea|Lens|Retina|Muscles in the iris adjust the opening that admits light.
Cochlea|Which spiral structure in the inner ear helps us hear?|Cochlea|Iris|Eardrum|Sinus|Hair cells in the cochlea turn mechanical movement into electrical signals.
Tendon|What usually connects a muscle to a bone?|Tendon|Ligament|Nerve|Artery|Tendons transmit the pull of contracting muscles to the skeleton.
Tooth_enamel|What is the hardest substance in the human body?|Tooth enamel|Bone|Cartilage|Fingernail|The highly mineralized enamel coating protects the crown of a tooth.
Continental_drift|Who proposed continental drift in 1912?|Alfred Wegener|Charles Darwin|James Hutton|Michael Faraday|Wegener used matching fossils and rock formations across oceans to argue that continents moved.
Pangaea|What was the supercontinent that began breaking apart around 200 million years ago?|Pangaea|Rodinia|Laurentia|Baltica|Much of Earth’s land was once joined into a single vast continent.
Earth%27s_magnetic_field|Which layer generates most of Earth’s magnetic field?|Outer core|Crust|Inner core|Upper mantle|Moving electrically conductive liquid metal drives a planetary dynamo.
Igneous_rock|Which rocks form as molten material cools?|Igneous|Sedimentary|Metamorphic|Fossil fuel|Granite cools slowly underground while basalt can form from lava at the surface.
Pumice|Why can some pieces of pumice float?|Trapped gas|Metal crystals|High salt|Magnetism|Bubbles preserved in rapidly cooling lava leave the rock full of tiny spaces.
Mohs_scale|Which mineral rates 10 on the Mohs hardness scale?|Diamond|Quartz|Topaz|Talc|The scale compares resistance to scratching. Talc sits at the opposite end.
Lightning|What produces thunder?|Rapid air expansion|Clouds colliding|Raindrops freezing|Wind on trees|Lightning heats a narrow channel of air so quickly that a shock wave forms.
Tornado|Which weather event is rated on the Enhanced Fujita scale?|Tornado|Hurricane|Blizzard|Drought|Investigators estimate tornado intensity from damage to structures and vegetation.
Coriolis_force|Which way is a moving air mass deflected in the Northern Hemisphere by Earth’s rotation?|To its right|To its left|Always north|Always south|The Coriolis effect reverses across the equator.
Barometer|What does a barometer measure?|Air pressure|Humidity|Wind speed|Rainfall|A traditional mercury barometer balances atmospheric pressure against a column of liquid.
Anemometer|What do the spinning cups of an anemometer measure?|Wind speed|Air pressure|Cloud height|Humidity|Faster wind makes a cup anemometer spin more rapidly.
Seismometer|Which instrument records ground motion from earthquakes?|Seismometer|Thermometer|Hydrometer|Altimeter|A recording of seismic motion is called a seismogram.
Tsunami|What triggers most tsunamis?|Undersea quakes|Daily tides|Strong winds|Heavy rain|A sudden shift in the seafloor can displace an enormous column of water.
`,
Animals:`
Platypus|Which mammal lays eggs and has a duck-like bill?|Platypus|Otter|Beaver|Capybara|The platypus is a monotreme, one of the few mammals that lay eggs.
Echidna|Which spiny animal is a close relative of the platypus?|Echidna|Hedgehog|Porcupine|Armadillo|Echidnas and platypuses are the only surviving groups of egg-laying mammals.
Wombat|Which animal is famous for cube-shaped droppings?|Wombat|Koala|Tapir|Sloth|Uneven stretching in a wombat’s intestine helps form the unusual corners.
Koala|Which leaves dominate a koala’s diet?|Eucalyptus|Bamboo|Maple|Oak|Koalas have a long digestive pouch where microbes help break down fibrous leaves.
Giant_panda|What forms a giant panda’s extra “thumb”?|A wrist bone|A claw|A tooth|A toe|An enlarged wrist bone helps pandas grip bamboo while feeding.
Red_panda|Which mountain range is part of the red panda’s native home?|Himalayas|Andes|Alps|Rockies|Wild red pandas live in mountain forests in the eastern Himalayas and southwestern China.
Sloth|What can give a sloth’s fur a green tint?|Algae|Pollen only|Copper|Feather dust|Algae can grow in the fur, helping the animal blend into its leafy surroundings.
Capybara|What is the world’s largest living rodent?|Capybara|Beaver|Marmot|Porcupine|The semiaquatic capybara is a relative of the guinea pig.
Beaver|Why are the fronts of beaver incisors orange?|Iron in enamel|Carrot pigment|Tree sap|Algae|Iron compounds color and strengthen the hard outer surface of a beaver’s incisors.
Bat|Which mammals can sustain powered flight?|Bats|Flying squirrels|Sugar gliders|Colugos|Bats flap wings supported by long fingers. The other three mammals glide.
Chiroptera|What does the name of the bat order Chiroptera mean?|Hand wing|Night mouse|Silent bird|Flying ear|Most of a bat’s wing membrane stretches between elongated finger bones.
Aye-aye|Which primate taps trees and fishes out grubs with a thin finger?|Aye-aye|Gibbon|Macaque|Gorilla|This Madagascan lemur listens for hollow spaces before gnawing into the wood.
Giraffe|How many neck vertebrae does a giraffe usually have?|Seven|Twelve|Twenty|Fourteen|Giraffes and humans have the same number of neck vertebrae, but very different lengths.
Okapi|Which forest animal is the giraffe’s closest living relative?|Okapi|Zebra|Moose|Gazelle|Despite its striped legs, the okapi belongs to the giraffe family.
Elephant|Which teeth grow into elephant tusks?|Incisors|Canines|Molars|Premolars|An elephant’s tusks are elongated upper incisors used for digging and other tasks.
Rhinoceros|A rhino’s horn is made mainly of what material?|Keratin|Bone|Ivory|Enamel|Keratin also gives human hair and fingernails their structure.
Camel|What does a camel store in its hump?|Fat|Water|Air|Salt|The hump supplies energy when food is scarce.
Pronghorn|Which North American animal sheds the outer sheaths of its horns each year?|Pronghorn|Bison|Mountain goat|Bighorn sheep|The pronghorn keeps its bony horn cores while replacing the outer covering.
Cheetah|Which living land animal wins a short sprint?|Cheetah|Lion|Ostrich|Greyhound|A flexible spine helps the cheetah stretch its stride during a chase.
Snow_leopard|Which big cat wraps its long tail around its face against Himalayan cold?|Snow leopard|Jaguar|Lion|Cheetah|The snow leopard’s thick tail doubles as a blanket and a balancing aid.
Tiger|What pattern can appear on a tiger’s skin beneath its fur?|Stripes|Rosettes|Scales|Checks|The striped pattern is unique to each tiger and can show through on the skin.
Polar_bear|What color is the skin beneath a polar bear’s coat?|Black|White|Pink|Blue|The hairs lack white pigment. They scatter light over dark skin.
Sea_otter|Which marine mammal often uses rocks to crack open shellfish?|Sea otter|Manatee|Dugong|Walrus|Some sea otters carry a favorite rock in a fold of skin under a forelimb.
Narwhal|What is a narwhal’s long spiral tusk?|A tooth|A horn|A bone spur|A fin|The tusk usually develops from the upper left canine in males.
Sperm_whale|Which living animal has the heaviest brain?|Sperm whale|Elephant|Blue whale|Gorilla|A sperm whale’s brain can weigh around eight kilograms.
Dolphin|How do dolphins produce the clicks used for echolocation?|Nasal structures|Teeth|Tail slaps|Gill covers|Structures near the blowhole produce clicks. Echoes help dolphins locate objects.
Walrus|Which animals use tusks to help pull themselves onto sea ice?|Walruses|Belugas|Sea lions|Manatees|Both male and female walruses grow long canine teeth.
Manatee|Which gentle marine mammal belongs to the order Sirenia?|Manatee|Seal|Dolphin|Sea otter|Manatees and dugongs are plant-eating aquatic mammals often called sea cows.
Whale_shark|What is the largest living fish?|Whale shark|Blue whale|Great white|Manta ray|Despite its name, the whale shark is a fish that filters small prey from water.
Great_white_shark|What makes up most of a great white shark’s skeleton?|Cartilage|Bone|Keratin|Chitin|Sharks and rays have skeletons made of cartilage, which can be reinforced with minerals.
Seahorse|Which seahorse parent carries developing young in a pouch?|Father|Mother|Both in turns|Neither|The female transfers eggs to the male’s brood pouch, where embryos develop.
Clownfish|Which stinging animals shelter clownfish?|Sea anemones|Box jellyfish|Sea urchins|Stingrays|A protective mucus layer helps clownfish live among stinging tentacles.
Electric_eel|An electric eel is actually a type of what fish?|Knifefish|True eel|Catfish|Shark|Electric eels are South American freshwater fish with specialized electrical organs.
Flying_fish|How do flying fish stay above the water after launching?|Gliding on fins|Flapping wings|Jetting water|Inflating sacs|Large pectoral fins act as gliding surfaces after a fast underwater sprint.
Pufferfish|What does a threatened pufferfish usually gulp underwater?|Water|Sand|Plankton|Oil|Its expandable stomach fills with water, making the fish harder to swallow.
Manta_ray|What are the horn-like flaps on a manta ray’s head used for?|Guiding food|Injecting venom|Digging nests|Making sounds|Cephalic fins funnel plankton-rich water toward the mouth.
Axolotl|Which animal normally keeps its feathery external gills as an adult?|Axolotl|Fire salamander|Tiger frog|Tree frog|Axolotls retain several juvenile features even after reaching reproductive maturity.
Wood_frog|Which frog can survive part of its body freezing in winter?|Wood frog|Bullfrog|Poison dart frog|Glass frog|Sugars and other protective compounds help cells survive while ice forms outside them.
Glass_frog|Which amphibian can show its internal organs through its belly?|Glass frog|Cane toad|Fire newt|Bullfrog|Some glass frogs have translucent skin on their undersides.
Komodo_dragon|What is the largest living lizard?|Komodo dragon|Green iguana|Gila monster|Nile monitor|This large monitor lizard is native to several Indonesian islands.
Gecko|What helps many geckos cling to smooth ceilings?|Tiny toe hairs|Sticky sweat|Magnets|Suction cups|Microscopic structures create close contact that allows weak molecular attractions to add up.
Chameleon|What can a chameleon aim in two directions at once?|Its eyes|Its tongue|Its tail|Its nose|Chameleons can scan separately with each eye and coordinate both when targeting prey.
Turtle|Which body parts form much of a turtle’s upper shell?|Ribs and spine|Teeth and jaw|Leg bones|Claws|A turtle’s shell is part of its skeleton, so it cannot crawl out of it.
King_cobra|Which snake famously builds a mound nest for its eggs?|King cobra|Boa constrictor|Anaconda|Rattlesnake|A female king cobra gathers leaves and guards the nest as the eggs develop.
Ostrich|How many toes does an ostrich have on each foot?|Two|Three|Four|Five|Ostriches run on two toes, with most weight carried by the larger inner toe.
Peregrine_falcon|Which bird can exceed 300 km/h in a hunting dive?|Peregrine falcon|Golden pheasant|Barn owl|Common raven|A peregrine folds its wings into a streamlined dive called a stoop.
Hummingbird|Which birds can sustain backward flight while feeding?|Hummingbirds|Swallows|Sparrows|Pelicans|Their rotating wings produce lift on both parts of the wingbeat.
Flamingo|What pigments give flamingos their pink color?|Carotenoids|Chlorophyll|Melanin|Hemoglobin|Flamingos obtain carotenoid pigments from algae and small animals in their food.
Emperor_penguin|Who incubates an emperor penguin’s egg through the Antarctic winter?|The male|The female|Older chicks|Both in a nest|The male balances the egg on his feet beneath a warm fold of skin.
Kiwi_(bird)|Where are a kiwi’s nostrils located?|Near the bill tip|Above its eyes|Under its wings|At the bill base|A kiwi probes the ground with a long bill and uses smell to find prey.
Albatross|Which living bird has the largest wingspan?|Wandering albatross|Bald eagle|Mute swan|Condor|A wandering albatross can stretch its wings more than three meters across.
Arctic_tern|Which bird travels between Arctic and Antarctic regions each year?|Arctic tern|Snowy owl|Emu|Atlantic puffin|By following summer across hemispheres, this tern sees an extraordinary amount of daylight.
Honey_bee|Which movement tells nestmates the direction and distance of food?|Waggle dance|Wing stretch|Head bob|Tail fan|The angle of the waggle run gives direction and its duration signals distance.
Monarch_butterfly|What plants do monarch caterpillars specialize in eating?|Milkweeds|Pine trees|Ferns|Grasses|Monarch larvae can store defensive chemicals from their host plants.
Dragonfly|Where do most dragonflies spend their juvenile stage?|In water|Under bark|In sand|Inside fruit|Aquatic nymphs hunt prey before climbing out to become flying adults.
Ladybug|Which garden pests do many ladybirds eat?|Aphids|Moles|Slugs only|Caterpillars only|Both larvae and adults of many ladybird species prey on aphids.
Spider|How many walking legs does a typical adult spider have?|Eight|Six|Ten|Twelve|Spiders are arachnids. Insects have just three pairs of legs.
Scorpion|What happens to many scorpions under ultraviolet light?|They fluoresce|They turn invisible|They shed instantly|They freeze solid|Compounds in the outer skeleton give off a blue-green glow.
Mantis_shrimp|What can form in water behind a smashing mantis shrimp’s strike?|Cavitation bubbles|Ice crystals|Salt crystals|Oil droplets|A sudden pressure drop forms bubbles that collapse with a second shock.
Horseshoe_crab|Which animals are closer relatives of horseshoe crabs than true crabs are?|Spiders|Lobsters|Shrimp|Barnacles|Horseshoe crabs and spiders belong to the chelicerate branch of arthropods.
Nautilus|How does a nautilus control buoyancy in its shell?|Chamber fluids|Flapping fins|Swallowing rocks|Inflating lungs|A tube links the chambers and helps regulate the amount of liquid inside.
Starfish|What do sea stars use to creep across rocks?|Tube feet|Tiny wings|Scales|Jointed legs|A water vascular system operates rows of tiny feet under each arm.
Coral|What kind of organism builds a stony coral colony?|Animal|Plant|Fungus|Bacterium|Tiny animals called polyps secrete calcium carbonate skeletons that can build reefs.
Jellyfish|Which organ do jellyfish lack despite responding to touch?|Brain|Tentacles|Mouth|Digestive cavity|A decentralized nerve net coordinates responses without a central brain.
Tardigrade|What nickname comes from the lumbering walk of a tardigrade?|Water bear|Sea horse|Sand tiger|Glass worm|These microscopic animals walk on four pairs of stubby legs.
`,
History:`
Rosetta_Stone|Which artifact helped scholars decipher Egyptian hieroglyphs?|Rosetta Stone|Dead Sea Scrolls|Bayeux Tapestry|Book of Kells|A decree in three scripts, including ancient Greek, gave scholars a way to compare the texts.
Great_Pyramid_of_Giza|For which pharaoh was the Great Pyramid at Giza built?|Khufu|Tutankhamun|Ramesses II|Akhenaten|Khufu’s pyramid is the oldest of the three great pyramids at Giza.
Tutankhamun|Who led the expedition that found Tutankhamun’s tomb in 1922?|Howard Carter|Arthur Evans|Mary Anning|Hiram Bingham|Carter’s team uncovered the entrance in Egypt’s Valley of the Kings.
Cleopatra|Which dynasty ended with Cleopatra VII and her son Caesarion?|Ptolemaic|Han|Tudor|Mughal|Egypt became a Roman province in 30 BCE after the fall of the Ptolemies.
Cuneiform|What surface did Mesopotamian scribes often use for cuneiform?|Clay tablets|Glass panes|Silk scrolls|Metal foil|A reed stylus pressed wedge-shaped marks into soft clay.
Code_of_Hammurabi|Which ancient kingdom produced the law code of Hammurabi?|Babylon|Macedon|Athens|Carthage|A surviving stone monument records laws from the reign of the Babylonian king.
Hanging_Gardens_of_Babylon|Which ancient wonder is traditionally associated with Babylon?|Hanging Gardens|Colossus|Great Lighthouse|Temple of Artemis|The gardens appear in ancient accounts, but their location and even existence remain debated.
Ancient_Olympic_Games|Where did the ancient Olympic Games take place?|Olympia|Athens|Sparta|Delphi|The games formed part of a religious festival honoring Zeus.
Parthenon|Which goddess was honored by the Parthenon in Athens?|Athena|Hera|Artemis|Aphrodite|The temple stood on the Acropolis and housed a monumental statue of Athena.
Battle_of_Marathon|Which city-state defeated a Persian invasion force with Plataean help in 490 BCE?|Athens|Corinth|Thebes|Sparta|The battle took place on the plain of Marathon northeast of Athens.
Alexander_the_Great|Who tutored the young Alexander the Great?|Aristotle|Socrates|Euclid|Pythagoras|Philip II of Macedon brought Aristotle to teach his son and other young nobles.
Terracotta_Army|Whose tomb complex does the Terracotta Army guard?|Qin Shi Huang|Kublai Khan|Sun Yat-sen|Emperor Meiji|Thousands of life-size clay figures were buried near China’s first imperial ruler.
Silk_Road|What was the Silk Road in practice?|A trade network|One paved road|A royal canal|A defensive wall|Many routes carried goods, technologies and beliefs across Eurasia.
Great_Wall_of_China|Which dynasty built many of the best-known brick sections of the Great Wall?|Ming|Shang|Tang|Song|Much of the wall visitors see near Beijing dates from the Ming period.
Hannibal|Which mountain range did Hannibal famously cross with elephants?|Alps|Andes|Himalayas|Urals|In 218 BCE the Carthaginian army entered Italy from the north.
Julius_Caesar|Which river did Caesar cross in 49 BCE to defy the Roman Senate?|Rubicon|Seine|Thames|Rhine|Leading troops across the boundary into Italy helped set off a civil war.
Augustus|Who became Rome’s first emperor?|Augustus|Nero|Trajan|Constantine|Octavian received the name Augustus in 27 BCE.
Pompeii|Which volcano buried Pompeii in 79 CE?|Vesuvius|Etna|Stromboli|Krakatoa|Layers of volcanic material preserved buildings and everyday objects in the Roman city.
Colosseum|What was the Colosseum originally known as?|Flavian Amphitheatre|Circus Maximus|Pantheon|Roman Forum|The Flavian dynasty built the amphitheater, which opened under Titus in 80 CE.
Hadrian%27s_Wall|In which present-day country can you walk along Hadrian’s Wall?|England|Italy|Germany|France|The Roman frontier ran across northern England from the Tyne to the Solway Firth.
Constantinople|Which modern city was once called Constantinople?|Istanbul|Athens|Sofia|Ankara|Constantine dedicated his new imperial capital on the site of Byzantium in 330 CE.
Hagia_Sophia|Which Byzantine emperor commissioned the present Hagia Sophia?|Justinian I|Augustus|Charlemagne|Nero|The enormous domed building was completed in Constantinople in 537.
Baghdad|Which dynasty founded Baghdad as a new capital in 762?|Abbasid|Ottoman|Mughal|Safavid|Caliph al-Mansur planned a circular capital beside the Tigris River.
Viking_Age|What type of ship carried Norse raiders up shallow rivers?|Longship|Galleon|Clipper|Dreadnought|A shallow draft let longships operate in coastal waters and rivers.
L%27Anse_aux_Meadows|Where is the Norse settlement of L’Anse aux Meadows?|Newfoundland|Iceland|Greenland|Orkney|The remains show that Norse voyagers reached North America around the year 1000.
Battle_of_Hastings|Who won the Battle of Hastings in 1066?|William of Normandy|Harold Godwinson|Richard I|Henry VIII|William’s victory opened the way for the Norman conquest of England.
Bayeux_Tapestry|How was the Bayeux Tapestry actually made?|Embroidery|Oil painting|Wood carving|Mosaic|Colored wool stitched onto linen tells the story of the Norman conquest.
Magna_Carta|Which English king agreed to Magna Carta in 1215?|John|Henry VIII|Edward VI|Charles I|Rebel barons met King John at Runnymede beside the Thames.
Mansa_Musa|Which empire did the wealthy ruler Mansa Musa govern?|Mali|Roman|Inca|Khmer|His pilgrimage to Mecca in 1324 became famous for the gold he distributed.
Timbuktu|Which major river flows near the historic trading city of Timbuktu?|Niger|Nile|Congo|Zambezi|Timbuktu connected trans-Saharan trade with river routes in West Africa.
Angkor_Wat|Which empire built Angkor Wat?|Khmer|Mongol|Aztec|Persian|The temple in present-day Cambodia was originally dedicated to Vishnu.
Machu_Picchu|Which civilization built Machu Picchu?|Inca|Maya|Aztec|Olmec|The fifteenth-century site sits high in the Andes of Peru.
Tenochtitlan|Which modern capital grew over the site of Tenochtitlan?|Mexico City|Lima|Quito|Bogotá|The Mexica built their capital on an island in Lake Texcoco.
Quipu|What did Inca officials use to keep numerical records?|Knotted cords|Clay cylinders|Wax tablets|Papyrus rolls|The position and type of knots could encode numbers in a decimal system.
Zheng_He|Who commanded seven Ming voyages across the Indian Ocean region?|Zheng He|Marco Polo|Ibn Battuta|James Cook|Between 1405 and 1433 the fleets reached ports as far away as East Africa.
Johannes_Gutenberg|Which printer is associated with Europe’s famous 42-line Bible?|Johannes Gutenberg|William Caxton|Aldus Manutius|Benjamin Franklin|The Gutenberg Bible was printed in Mainz in the 1450s using movable metal type.
Bi_Sheng|What material did Bi Sheng use for movable type in eleventh-century China?|Baked clay|Rubber|Lead|Glass|Individual ceramic characters could be arranged into a page and reused.
Leonardo_da_Vinci|Which artist filled notebooks with mirror writing and flying machines?|Leonardo da Vinci|Raphael|Titian|Donatello|Leonardo often wrote from right to left, making his notes easy to read in a mirror.
Sistine_Chapel_ceiling|Who painted the ceiling of the Sistine Chapel between 1508 and 1512?|Michelangelo|Leonardo|Botticelli|Caravaggio|The ceiling frescoes include the famous scene of two hands almost touching.
Ferdinand_Magellan|Who completed the first expedition around the globe after Magellan died?|Juan Sebastián Elcano|Francis Drake|Vasco da Gama|James Cook|Elcano brought the surviving ship Victoria back to Spain in 1522.
Vasco_da_Gama|Which navigator reached India by sailing from Europe around southern Africa in 1498?|Vasco da Gama|Christopher Columbus|Henry Hudson|Abel Tasman|His fleet reached Calicut on India’s southwest coast.
Elizabeth_I|Which queen ruled England when the Spanish Armada sailed in 1588?|Elizabeth I|Mary I|Anne|Victoria|The Armada’s failed campaign came three decades into Elizabeth’s reign.
Galileo_Galilei|Which planet did Galileo find four moons orbiting in 1610?|Jupiter|Saturn|Venus|Mars|The discovery showed that objects in the sky could circle something other than Earth.
Nicolaus_Copernicus|What did Copernicus place near the center of his planetary model?|The Sun|Earth|The Moon|Jupiter|His major work on a Sun-centered system appeared in 1543.
Isaac_Newton|What is the short title of Newton’s landmark 1687 book on motion and gravity?|Principia|Opticks|Almagest|Elements|The Principia brought terrestrial and celestial motion together under the same laws.
Great_Fire_of_London|Where did the Great Fire of London begin in 1666?|A bakery|A theater|A shipyard|A palace|The blaze began in a bakery on Pudding Lane and spread through the city.
Taj_Mahal|Who commissioned the Taj Mahal in memory of Mumtaz Mahal?|Shah Jahan|Akbar|Babur|Aurangzeb|The Mughal emperor built the mausoleum beside the Yamuna River in Agra.
United_States_Declaration_of_Independence|Which city hosted the adoption of the US Declaration of Independence?|Philadelphia|Boston|New York|Washington, DC|The Continental Congress adopted the declaration on July 4, 1776.
Storming_of_the_Bastille|Which Paris fortress was stormed on July 14, 1789?|Bastille|Versailles|Louvre|Arc de Triomphe|The fortress and prison became a symbol of royal authority during the French Revolution.
Battle_of_Waterloo|In which modern country did Napoleon lose at Waterloo?|Belgium|France|Germany|Austria|The battle south of Brussels in 1815 ended Napoleon’s return to power.
Haitian_Revolution|Which country declared independence from France in 1804 after a revolt against slavery?|Haiti|Cuba|Jamaica|Barbados|The Haitian Revolution began in the French colony of Saint-Domingue in 1791.
Ada_Lovelace|Which machine did Ada Lovelace write an algorithm for in 1843?|Analytical Engine|ENIAC|Pascaline|Colossus|Her notes on Charles Babbage’s proposed machine included a way to calculate Bernoulli numbers.
Charles_Darwin|What ship carried Charles Darwin on his five-year voyage?|HMS Beagle|HMS Endeavour|Mayflower|HMS Victory|Darwin’s voyage from 1831 to 1836 included a visit to the Galápagos Islands.
Suez_Canal|Which two seas did the Suez Canal connect when it opened in 1869?|Mediterranean and Red|Black and Caspian|Baltic and North|Red and Arabian|The canal made a sea journey between Europe and Asia possible without rounding Africa.
Eiffel_Tower|For which event was the Eiffel Tower built?|1889 World’s Fair|1900 Olympics|Paris Peace Talks|Tour de France|The iron tower served as a centerpiece of the Paris exposition in 1889.
Statue_of_Liberty|Which country gave the Statue of Liberty to the United States?|France|Spain|Britain|Italy|French sculptor Frédéric Bartholdi designed the statue dedicated in New York Harbor in 1886.
Wright_brothers|Where did the Wright brothers fly their powered aircraft in 1903?|North Carolina|Ohio|Florida|California|The first flight at Kill Devil Hills lasted just twelve seconds.
Titanic|Where was the Titanic built?|Belfast|Liverpool|Southampton|New York|Harland and Wolff built Titanic in Belfast. Its maiden voyage began in Southampton.
Panama_Canal|Which oceans did the Panama Canal link in 1914?|Atlantic and Pacific|Indian and Pacific|Arctic and Indian|Atlantic and Indian|Locks lift ships to a lake above sea level for part of the crossing.
Amelia_Earhart|Who became the first woman to fly solo across the Atlantic?|Amelia Earhart|Bessie Coleman|Amy Johnson|Harriet Quimby|Earhart flew from Newfoundland to Northern Ireland in 1932.
United_Nations|In what year did the United Nations officially come into existence?|1945|1919|1939|1955|The UN Charter took effect on October 24, 1945.
Sputnik_1|What was the first artificial satellite to orbit Earth?|Sputnik 1|Explorer 1|Vostok 1|Apollo 8|The Soviet Union launched the radio-beeping sphere in October 1957.
Yuri_Gagarin|Who became the first human to travel into space?|Yuri Gagarin|John Glenn|Neil Armstrong|Alan Shepard|Gagarin completed one orbit aboard Vostok 1 in April 1961.
Apollo_11|What was the name of Apollo 11’s lunar module?|Eagle|Columbia|Odyssey|Orion|Eagle landed on the Moon while Michael Collins orbited above in Columbia.
Berlin_Wall|In which year did the Berlin Wall’s crossings open to crowds?|1989|1961|1975|1999|The border opened on November 9, less than a year before German reunification.
`
}
export const extra=Object.entries(sets).flatMap(([topic,records])=>
 records.trim().split('\n').map((line,i)=>{
  const [ref,q,...rest]=line.split('|')
  const why=rest.pop()
  const source=ref.startsWith('@')?'https://science.nasa.gov/'+ref.slice(1)+'/facts/':'https://en.wikipedia.org/wiki/'+ref
  return {id:topic.toLowerCase()+'-'+(11+i),topic,q,opts:rest,why,source}
 }))
