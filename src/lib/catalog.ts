export type Photo = {file:number|string; src?:string; x:number; y:number; w:number; h:number};
export type Piece = {id:string;name:string;group:string;description:string;photos:Photo[]};
const photo=(file:number,y:number,h:number,x=0,w=706):Photo=>({file,y,h,x,w});
export const pieces:Piece[]=[
 {id:'lion-tail',name:'Lion Tail',group:'Pattern & form',description:'Sculptural vessels with sweeping tail-shaped handles and painted stripes in mint, forest green, orange, and golden yellow.',photos:[1,2].map(n=>({file:`lion-tail-${n}`,src:`/collections/lion-tail-${n}.webp`,x:0,y:0,w:0,h:0}))},
 {id:'madrid',name:'Madrid',group:'Otherworldly',description:'Sculptural black pitchers with bull-inspired silhouettes, small horns, and curled tail handles. A playful pair with richly textured surfaces.',photos:[1,2,3].map(n=>({file:`madrid-${n}`,src:`/collections/madrid-${n}.webp`,x:0,y:0,w:0,h:0}))},
 {id:'geometric-bowls',name:'Blue & Teal Geometry',group:'Pattern & form',description:'Blue Geometry vessels, Geometric Bowls, and Teal Perspective come together in a collection of blue, teal, and cream geometric forms.',photos:[...[1,2,3,4].map(n=>({file:`blue-geometry-${n}`,src:`/collections/blue-geometry-${n}.webp`,x:0,y:0,w:0,h:0})),...[1,2,3,4].map(n=>({file:`geometric-bowls-${n}`,src:`/collections/geometric-bowls-${n}.webp`,x:0,y:0,w:0,h:0})),photo(2609,250,690),photo(2608,250,690)]},
 {id:'playground',name:'Playground',group:'Pattern & form',description:'A rounded, three-footed vessel in earthy orange, with playful lines and geometric shapes in red, blue, yellow, and cream.',photos:[1,2,3,4].map(n=>({file:`playground-${n}`,src:`/collections/playground-${n}.webp`,x:0,y:0,w:0,h:0}))},
 {id:'orange-geometry',name:'Orange Geometry',group:'Pattern & form',description:'Orange and golden-yellow patterns wrap a pair of sculptural cream vessels, shown side by side and stacked.',photos:[1,2,3].map(n=>({file:`orange-geometry-${n}`,src:`/collections/orange-geometry-${n}.webp`,x:0,y:0,w:0,h:0}))},
 {id:'teal-geometry',name:'Teal Geometry',group:'Pattern & form',description:'Teal and cream geometric patterns connect sculptural vessels in varied shapes, shown together, individually, and stacked.',photos:[1,2,3,4,5,6,7].map(n=>({file:`teal-geometry-${n}`,src:`/collections/teal-geometry-${n}.webp`,x:0,y:0,w:0,h:0}))},
 {id:'carousel',name:'Carousel',group:'Circus',description:'A procession of horses circles a sculptural vase, framed by playful red and cream stripes.',photos:[photo(2610,365,770)]},
 {id:'tiny-worlds',name:'Tiny Worlds',group:'Little worlds',description:'Small houses and trees turn everyday vessels into landscapes to get lost in.',photos:[photo(2603,380,770),photo(2602,395,760)]},
 {id:'staircase',name:'Staircase',group:'Little worlds',description:'A quiet cream vessel with a staircase to somewhere unexpected.',photos:[photo(2616,305,820)]},
 {id:'rose-tinted',name:'Rose Tinted',group:'Circus',description:'Red and cream meet in a stacked form that feels part circus tent, part imagined architecture.',photos:[photo(2612,370,770)]},
 {id:'light-traveler',name:'Light Traveler',group:'Otherworldly',description:'A three-legged explorer with a dark ceramic body and a window into another world.',photos:[photo(2614,355,725),photo(2615,340,745)]},
 {id:'jester',name:'Jester',group:'Little worlds',description:'An expressive face, a tiny home, and a tree: a whole character, shaped in clay.',photos:[photo(2604,250,760)]},
 {id:'color-play',name:'Color Play',group:'Circus',description:'A bright composition of stripes, spouts, and unexpected details.',photos:[photo(2613,560,720)]},
 {id:'time-capsules',name:'Time Capsules',group:'Otherworldly',description:'Weathered surfaces and mechanical details give these vessels the feeling of artifacts from another time.',photos:[photo(2611,574,386,46,612)]},
 {id:'blue-perspective',name:'Blue Perspective',group:'Pattern & form',description:'Cobalt planes play with depth across a bottle-shaped vessel.',photos:[photo(2605,245,770)]},
 {id:'black-orbit',name:'Black Orbit',group:'Pattern & form',description:'A matte black silhouette with an off-center spherical detail.',photos:[photo(2607,235,680)]},
 {id:'poppy',name:'Poppy',group:'Otherworldly',description:'Soft green, pink rims, and flashes of orange come together in an unusual little arrangement.',photos:[photo(2601,395,760)]},
];
