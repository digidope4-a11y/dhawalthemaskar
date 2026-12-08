/* content.js: everything you will edit most often.
   D = disciplines and their categories. P = your works. X = project page text (same order as P). G = gallery captions.
   Optional fields on each work in P:
     img:"images/cover.jpg"                          replaces the generated cover
     gal:["images/a.jpg","images/b.jpg","images/c.jpg"]   the three gallery images on the project page
     wide:1                                           show the cover as a wide frame (video works always are)
     r:"Role text"                                    replaces the discipline's default role on the project page
     note:"Small print"                               shown under the facts, for example a disclaimer
     rows:[["The brief","..."],["The approach","..."]] replaces this work's text from X (any number of rows)
     book:["images/p1.webp",...]  pdf:"docs/file.pdf"  turns the project page into a flip book (see README)
     toc:[["Part",[["Page title",5]]]]  pt:{1:"Cover"}  jump list and page descriptions for the flip book
     hl:[[1,"Cover","#1E1625"],...]                 pages shown in the home reel and carousel: [page number, label, colour]
   Without img and gal, the site draws generated artwork so the layout always looks complete. */

/* ---- Edit your work here ---- */
const D={
motion:{n:"Motion design",r:"Concept, design, animation",s:["Logo animation","Explainers","Title sequences"],d:"Logos, ideas and stories that move with intent, built in After Effects and Cinema 4D."},
brand:{n:"Branding",r:"Strategy, identity, guidelines",s:["Identity systems","Logo design","Packaging"],d:"Names, marks and the rules that keep them consistent, from first sketch to guidelines your team will use."},
graphic:{n:"Graphic design",r:"Art direction, layout, production",s:["Posters","Editorial","Social creative"],d:"Print and screen layouts with a clear point of view: posters, magazines and campaign graphics."},
video:{n:"Video production",r:"Direction, shoot, edit, colour",s:["Brand films","Music videos","Reels"],d:"Concept, shoot and edit in one place. Scripting, direction, cutting, colour and sound, ready to publish."}};
const P=[
{t:"Blue Mokai",y:2026,k:"brand",s:"Identity systems",c:["#491D1D","#C94455","#F1E4C2"],wide:1,
 b:"A brand identity and launch campaign that reimagines an Indian specialty coffee roaster for the US market. Four coffees, five hills and one cat on every bag.",
 tl:"Illustrator",r:"Brand identity, packaging, campaign design",
 note:"A student concept for a design competition. Blue Mokai is a fictional brand and is not affiliated with Blue Tokai Coffee Roasters or any brand named in the deck.",
 img:"images/blue-mokai/p35.webp",
 book:Array.from({length:43},(_,i)=>"images/blue-mokai/p"+String(i+1).padStart(2,"0")+".webp"),
 pdf:"docs/blue-mokai-brand-campaign.pdf",
 pt:{1:"Cover",2:"Project disclaimer",3:"Contents",4:"Part 1, Brand identity",13:"Part 2, Visual identity",32:"Part 3, Brand in action",37:"Part 4, Brand online",43:"Thank you"},
 hl:[[1,"Cover","#1E1625"],[6,"Our story","#6FA6D8"],[15,"Logo and clearspace","#1D2A33"],[18,"Color palette","#A9BDD5"],[21,"Packaging","#3B4A22"],[35,"Heartwood Estate","#491D1D"],[38,"Instagram grid","#2A1F3D"],[42,"Launch email","#1B2A55"]],
 toc:[["Brand identity",[["Introduction",5],["Our story",6],["Our mission",7],["Our beliefs",8],["Our vision",9],["Personality and voice",10],["Target audience",11],["Competitors",12]]],
  ["Visual identity",[["Moodboard",14],["Logo and clearspace",15],["Logo misuse",16],["Logo use",17],["Color palette",18],["Typography",19],["Typography guidelines",20],["Packaging",21],["Back labels",22],["Pouch dimensions",23],["Flavors",24],["Label system",25],["Origin and traceability",26],["Photography style",27],["Art direction",28],["Icons and doodles",29],["Patterns",30],["Pattern usage",31]]],
  ["Brand in action",[["Mockup showcase",33],["Daybreak House Blend",34],["Heartwood Estate",35],["Estate Light",36]]],
  ["Brand online",[["Instagram grid",38],["Story templates",39],["Carousel",40],["Ad set",41],["Launch email",42]]]],
 rows:[["The brief","Take an Indian specialty coffee roaster to American customers. The deck covers the whole job: the brand story and voice, a visual identity and packaging system, and an integrated campaign across social, ads and email."],
  ["The approach","The idea is to brew slowly. The voice talks like a host and names the place, so every bag is printed with the hill its coffee came from, and Mokai, the estate cat, sits on each one. A condensed display face, a handwritten script and a palette of aubergine, pale blue, cream and brown tie four coffees into one family, and a coded label system tells them apart on the shelf."],
  ["What’s inside","Forty-three pages in four parts. Brand identity: story, mission, beliefs, voice, audience and competitors. Visual identity: logo, color, type, packaging, labels, photography, icons and patterns. Brand in action: mockups of the coffees on shelf and in hand. Brand online: an Instagram grid, story templates, a carousel, an ad set and a launch email."]]}];

/* ---- Project pages: the brief, approach and result for a work, in the same order as P. Works with their own `rows` (like Blue Mokai) can leave this empty. ----
   Add one entry per work, for example:  ["The brief...","The approach...","The result..."], */
const X=[];

/* ---- Gallery captions for the three gallery images on a project page ---- */
const G={motion:["Opening frame","Mid-animation","Final lockup"],brand:["Primary mark","Colour and type","In use"],graphic:["Full layout","Detail","In context"],video:["Opening shot","Grade test","Final frame"]};
