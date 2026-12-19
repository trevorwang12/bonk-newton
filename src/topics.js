export const topics=[
 ['Science','From lab benches to everyday life.','Why does a straw look bent in water? Explore light, forces, cells, chemistry and the science inside ordinary objects.'],
 ['Space','From Mercury to the Milky Way.','Compare planetary days, follow spacecraft and explore the icy moons, stars and galaxies beyond Earth.'],
 ['Animals','From tide pools to treetops.','Discover the strange ways animals eat, move and survive, from diving falcons to deep-sea giants.'],
 ['History','From ancient cities to spaceflight.','Trace the people, inventions and turning points that connect ancient civilizations with the modern world.']
].map(([name,tag,description])=>({name,tag,description,noun:name==='Animals'?'Animal':name,slug:name.toLowerCase().replace(/s$/,'')+'-facts'}))
