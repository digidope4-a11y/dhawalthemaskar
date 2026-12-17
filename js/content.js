/* content.js: everything you will edit most often.
   SITE = your name, email and social links.  D = your disciplines.  P = your works.
   Each work in P:
     t:"Title"  k:"motion|brand|graphic|video"  y:2026  c:[three colours for the generated cover]
     img:"images/cover.jpg"   an image for the cover (optional; without it the site draws a cover from c)
     b:"A paragraph about the project"   r:"Your role"   tl:"Tools used"   (all optional)
     video:"videos/clip.mp4"   your own video file: the project then plays it in place of the cover (optional)
     poster:"images/poster.jpg"   the picture shown before a video plays, if it should differ from img (optional)
     wide:1   a wide (landscape) video: the project shows it full width, with the text underneath (optional)
     fill:1   side by side, with the video panel shaped to the video so no black bars show (for a 3:2 video) (optional)
     gal:[…]  a set of images shown as a slider in the project (optional)
     also:["experimental"]   extra categories the project shows under, as well as k (optional)
     loop:1   a video that starts by itself with sound and repeats (if the browser blocks sound, it plays muted) (optional)
     ch:[["Chapter name",4]]   chapters, as [name, first page number]; they appear as jump links in the side panel (optional, with pages)
     pages:["images/p1.webp","images/p2.webp"]   a list of page images (for example the pages of a PDF): the project then shows them as a scroll-down case study (optional)
     yt:"VIDEO_ID"   a YouTube link or id, if you would rather embed from YouTube (optional)
   The works below are SAMPLES so the site looks complete. Replace them with your own, or delete them all. */

const SITE={name:"Dhawal Themaskar",email:"digidope4@gmail.com",
social:[["Instagram","https://www.instagram.com/dy7nm/"],["LinkedIn","https://www.linkedin.com/in/dhawal-themaskar-6683aa309"],["Behance","https://www.behance.net/dhawalthemaskar1"]]};

const D={
motion:{n:"Motion design",r:"Concept, design, animation",d:"Logos, ideas and stories that move with intent, built in After Effects and Cinema 4D."},
brand:{n:"Branding",r:"Strategy, identity, guidelines",d:"Names, marks and the rules that keep them consistent, from first sketch to guidelines your team will use."},
graphic:{n:"Graphic design",r:"Art direction, layout, production",d:"Print and screen layouts with a clear point of view: posters, magazines and campaign graphics."},
video:{n:"Video production",r:"Direction, shoot, edit, colour",d:"Concept, shoot and edit in one place. Scripting, direction, cutting, colour and sound, ready to publish."},
experimental:{n:"Experimental",r:"Edit, effects, sound design",d:"Personal edits where I try out new looks, cuts and effects."}
};

const BM=Array.from({length:43},(_,i)=>"images/blue-mokai/p"+String(i+1).padStart(2,"0")+".webp");
const P=[
{t:"Pyar+Tum: Music Video Edit",k:"video",also:["experimental"],y:2026,c:["#0B0B10","#2433FF","#ffffff"],img:"images/pyar-tum-thumb.jpg",video:"videos/music-video-edit.mp4",r:"Edit",b:"An experimental edit of Nanku’s “Pyar+Tum”, from his 2026 album Pyar N’ Stuff, made for Instagram as a tribute to the artist. It cuts between colour and black-and-white footage with on-screen lyrics, set to a song about someone so captivating they slip from your dreams into real life."},
{t:"Blue Mokai Brand Campaign",k:"brand",y:2026,c:["#171020","#9FBBE0","#F1E4C2"],img:"images/blue-mokai/thumb.jpg",pages:BM,ch:[["Brand identity",4],["Visual identity",13],["Brand in action",32],["Brand online",37]],r:"Brand identity, packaging, campaign",b:"A brand identity and integrated campaign for Blue Mokai, an Indian specialty coffee roaster adapted for the US market. Across 43 pages: brand story and voice, visual identity and packaging, mockups, and an online presence. A student concept for a design competition. Blue Mokai is a fictional brand, not affiliated with Blue Tokai Coffee Roasters."},
{t:"Magazine Posters",k:"graphic",c:["#1A1714","#7A1414","#ffffff"],img:"images/magazine-card.jpg",gal:["images/magazine/forbes-kanye.jpg","images/magazine/forbes-ye.jpg","images/magazine/utopia.jpg"],r:"Art direction, layout, typography, photo editing",b:"Concept magazine covers and an album poster, made as personal design studies and not as official work for the brands or artists. Two are Forbes-style covers about Ye and the album Vultures. The third is a tracklist poster for Travis Scott’s Utopia, with cut-out photography, a hand-drawn title and an inverted-photo inset."},
{t:"Talking Head Ads for Accounting Firm",k:"motion",y:2026,c:["#0A4FA8","#2D8CD9","#ffffff"],img:"images/talking-head-ads-card.jpg",video:"videos/talking-head-ads.mp4",poster:"images/talking-head-ads-poster.jpg",wide:1,r:"Talking-head ad creation, kinetic type, motion graphics",b:"Talking-head ads for an accounting firm, made for vertical feeds. In each one an on-camera speaker explains how the firm approaches outsourced accounting: learning a client’s processes, tools and workflows before any work begins, and how the two teams communicate. Animated captions, kinetic type on soft blue gradients and picture-in-picture frames carry the message on screen as well as in speech. It shows three of the ads side by side."},
{t:"Phonkverse: Logo Intro",k:"motion",y:2022,c:["#0B0B10","#7B3FF2","#ffffff"],img:"images/phonkverse-card.jpg",video:"videos/phonkverse-intro.mp4",poster:"images/phonkverse-poster.jpg",loop:1,r:"Logo animation, glitch effects, motion design",b:"A short logo intro for Phonkverse. The wordmark builds up, breaks into an RGB-split glitch, then gives way to the logo mark. The intro runs twice: the first version ends on a snake-head mark, the second on a coiled snake."},
{t:"It's Totally Social: Logo Intro",k:"motion",y:2026,c:["#E8692A","#F2A774","#ffffff"],img:"images/its-totally-social-card.jpg",video:"videos/its-totally-social-intro.mp4",poster:"images/its-totally-social-poster.jpg",loop:1,r:"Logo animation, kinetic type, motion design",b:"A logo intro for It's Totally Social, a digital marketing agency. A glowing heart drifts across a warm orange gradient and writes out the line one stop for digital marketing, word by word. The type then breaks apart and rebuilds as the It's Totally Social wordmark, before the colour drops away to a dark end card."},
{t:"Nuts: Lyric Edit",k:"experimental",c:["#0B0B10","#C1121F","#ffffff"],img:"images/nuts-card.jpg",video:"videos/nuts-edit.mp4",poster:"images/nuts-poster.jpg",r:"Edit, colour, kinetic captions",b:"A short lyric edit built on mood. Grainy footage is pushed into deep red and night green, with light leaks and glow. Typewriter-style lyrics sit low in the frame, and the cut follows the beat. It closes on my dh44nu signature."},
{t:"Sukuna: Anime Edit",k:"experimental",c:["#07080C","#E8E4D8","#C1121F"],img:"images/sukuna-card.jpg",video:"videos/sukuna-edit.mp4",poster:"images/sukuna-poster.jpg",fill:1,r:"Edit, effects, sound sync",b:"An anime edit cut to the beat, with a CRT screen look: curved frame, scan lines and colour fringing. Lyric captions and glowing title type land on the hits, and colour shifts cycle through the action shots."},
];
