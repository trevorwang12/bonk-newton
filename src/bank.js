import {collectionBank} from './collection.js'
import {extra} from "./questions.js"
import {sources} from './sources.js'
// The first choice is the answer. Presentation order is randomized in the quiz.
const topics = {
Space:[
[0,'Which planet has the shortest day in our solar system?','Jupiter|Mars|Saturn|Venus','Jupiter spins once in just under 10 hours. You could fit more than two of its days into one Earth day.'],
[1,'Which planet spins so slowly that one rotation takes longer than its year?','Venus|Earth|Mercury|Neptune','Venus needs 243 Earth days to spin once, but only 225 to orbit the Sun.'],
[2,'Which planet is home to Olympus Mons?','Mars|Venus|Mercury|Earth','Olympus Mons on Mars is about three times the height of Mount Everest.'],
[0,'What is Jupiter’s Great Red Spot?','A storm|A crater|A volcano|An ocean','The Great Red Spot is a giant storm that has raged for hundreds of years.'],
[2,'How many moons does Mars have?','Two|None|One|Four','Phobos and Deimos are small, irregularly shaped moons named for fear and dread.'],
[1,'Which planet has the hottest surface?','Venus|Mercury|Mars|Jupiter','A thick atmosphere traps heat on Venus. Even Mercury, closer to the Sun, has a cooler average surface.'],
[5,'About how long does sunlight take to reach Earth?','8 minutes|8 seconds|8 hours|8 days','Light takes roughly 8 minutes and 20 seconds to travel the average distance from the Sun to Earth.'],
[4,'How far away is the Moon on average?','384,400 km|38,440 km|3,844 km|3.8 million km','The average gap between Earth and the Moon spans about 30 Earth diameters.'],
[5,'Which object holds nearly all the mass in our solar system?','The Sun|Jupiter|Earth|Saturn','The Sun accounts for about 99.8% of the mass in our solar system.'],
[1,'On which planet would you see the Sun rise in the west?','Venus|Mars|Earth|Jupiter','Venus spins in the opposite direction to most planets, reversing the familiar sunrise.']
],
Science:[
[7,'Which law explains why a book stays put until something moves it?','First law|Second law|Third law|Ohm’s law','Newton’s first law describes inertia. Without a net force, an object keeps its velocity.'],
[7,'In Newton’s equation F = ma, what does “a” stand for?','Acceleration|Area|Altitude|Angle','The net force on an object equals its mass times its acceleration.'],
[5,'What powers the Sun?','Nuclear fusion|Burning coal|Friction|Lightning','Hydrogen nuclei fuse into helium in the core, releasing energy.'],
[3,'About how much of Earth’s surface is covered by ocean?','71%|29%|45%|93%','The ocean covers about 71% of our planet. Most of this water is salty.'],
[4,'How strong is gravity on the Moon compared with Earth?','One sixth|One half|Twice as strong|The same','You would weigh about one sixth as much on the Moon. Your mass would stay the same.'],
[7,'Which law pairs every action with an equal and opposite reaction?','Third law|First law|Second law|Hooke’s law','When you push the ground backward with your foot, the ground pushes you forward.'],
[3,'Which gas makes up most of Earth’s atmosphere?','Nitrogen|Oxygen|Carbon dioxide|Helium','About 78% of the air near Earth’s surface is nitrogen. Oxygen comes second at about 21%.'],
[2,'What gives Mars its rusty color?','Iron oxides|Liquid lava|Copper|Red algae','Iron minerals in the dust oxidize, giving the planet its familiar reddish appearance.'],
[1,'What gas dominates the atmosphere of Venus?','Carbon dioxide|Oxygen|Hydrogen|Argon','The dense, carbon dioxide-rich atmosphere creates a powerful greenhouse effect.'],
[7,'If mass stays fixed and net force doubles, what happens to acceleration?','It doubles|It halves|It stays fixed|It quadruples','Newton’s second law makes acceleration directly proportional to net force at a fixed mass.']
],
Animals:[
[13,'What is the largest animal known to have lived on Earth?','Blue whale|Megalodon|Giant squid|African elephant','Even the largest known dinosaurs weighed less than the heaviest blue whales.'],
[16,'Which of these animals belongs to the dolphin family?','Orca|Blue whale|Manatee|Whale shark','Orcas, also known as killer whales, are the largest members of the dolphin family.'],
[13,'What tiny animals make up most of a blue whale’s diet?','Krill|Clams|Jellyfish|Sea stars','A feeding blue whale can eat several tons of these small crustaceans in a day.'],
[14,'What gives the green sea turtle its name?','Its fat|Its shell|Its eyes|Its eggs','The greenish color is in the fat beneath its shell. The shell itself can be brown.'],
[12,'How many arms does a giant Pacific octopus have?','Eight|Six|Ten|Twelve','An octopus uses the suckers on its eight arms to explore its surroundings and catch prey.'],
[15,'Which whales use a curtain of bubbles to herd prey?','Humpbacks|Belugas|Narwhals|Sperm whales','Some humpbacks blow bubbles around schools of fish before lunging up through the middle.'],
[14,'What do adult green turtles mainly eat?','Seagrass & algae|Seals|Krill|Squid','Unlike most sea turtles, adult green turtles eat mostly plants and algae.'],
[16,'What do scientists call a family group of orcas?','Pod|Pride|Flock|Herd','Orcas often live in close family groups called pods, with several generations traveling together.'],
[13,'What do blue whales use to strain prey from water?','Baleen|Teeth|Gills|Fins','Fringed plates of baleen trap krill as the whale pushes water out of its mouth.'],
[15,'Which humpback whales sing long, complex songs?','Males|Females only|Newborns|Calves only','Male humpbacks repeat patterns of sound that can change over time.']
],
History:[
[8,'What earned Albert Einstein his Nobel Prize in Physics?','Photoelectric effect|Relativity|Radioactivity|X-rays','The prize citation singled out his discovery of the law of the photoelectric effect.'],
[9,'Who was the first woman to win a Nobel Prize?','Marie Curie|Ada Lovelace|Lise Meitner|Rosalind Franklin','Curie shared the 1903 Nobel Prize in Physics with Pierre Curie and Henri Becquerel.'],
[10,'Which discovery won the very first Nobel Prize in Physics?','X-rays|Radio waves|Electrons|Neutrons','Wilhelm Röntgen received the inaugural physics prize in 1901 for the rays he discovered in 1895.'],
[11,'Which antibiotic did Alexander Fleming discover in 1928?','Penicillin|Tetracycline|Streptomycin|Amoxicillin','Fleming noticed that a mold prevented bacteria from growing around it.'],
[9,'Which city was Marie Curie born in?','Warsaw|Paris|Berlin|Vienna','She was born Maria Skłodowska in Warsaw in 1867 and later studied in Paris.'],
[8,'Which year is listed on Einstein’s Nobel Prize in Physics?','1921|1905|1915|1939','Einstein received the 1921 prize in 1922, after the committee reserved it for a year.'],
[10,'Who discovered X-rays in 1895?','Wilhelm Röntgen|Max Planck|Niels Bohr|Louis Pasteur','Röntgen found that mysterious rays could pass through objects and leave an image.'],
[11,'How many scientists shared the 1945 Nobel Prize for penicillin?','Three|Two|Four|One','Alexander Fleming, Ernst Chain and Howard Florey shared the prize for penicillin and its curative effect.'],
[9,'What did Marie and Pierre Curie investigate for their 1903 prize?','Radiation|Sound waves|Magnetic poles|Gravity','The Curies’ work explored the radiation that Henri Becquerel had discovered.'],
[8,'In which country was Albert Einstein born?','Germany|Switzerland|Austria|France','Einstein was born in Ulm, Germany, in 1879. He later studied in Switzerland.']
]}
export const bank = Object.entries(topics).flatMap(([topic,list])=>list.map(([id,q,opts,why],i)=>({topic,id:topic.toLowerCase()+'-'+(i+1),q,opts:opts.split('|'),why,source:sources[id]}))).concat(extra,collectionBank)
