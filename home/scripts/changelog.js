const changelog = [
  {
    status: `Added cache busting for some home page scripts, blog, and OC gallery`,
    date: "14/11/2026",
  },
  {
    status: `Added <a href="https://kanekos.neocities.org/oc-gallery/">OC gallery</a> to the home page directory`,
    date: "23/10/2026",
  },
  {
    status: `Launched <a href="https://kanekos.neocities.org/oc-gallery/">OC gallery page</a>!! (Although it will probably remain as a WIP for a looong time). Also added minor UI fix for <a href="https://kanekos.neocities.org/sketchlog/">sketch log</a> page`,
    date: "20/10/2026",
  },
  {
    status: `Added a new <a href="https://kanekos.neocities.org/games/">games</a> page to compile all the games I've made, and added a new neighbourhood section to the homepage (again please clear cache if it looks weird to you ;w;)`,
    date: "11/10/2026",
  },
  {
    status: `Welcome to my new home page! Featuring a new noticeboard section to share the latest site updates, and a more compact directory section. Please clear cache or hard refresh if it looks messed up to you!`,
    date: "10/10/2026",
  },
  {
    status: `Very minor UI update to my <a href="https://kanekos.neocities.org/blog/">blog page</a> and added a <a href="https://kanekos.neocities.org/blog/posts/2026-10-06-Basic-Renpy-Tutorial/">new blog post</a> on the basics of Ren'Py`,
    date: "06/10/2026",
  },
  {
    status: `Revamped my sketch log page at last! Check it out <a href="https://kanekos.neocities.org/sketchlog/">here!</a>`,
    date: "05/10/2026",
  },
  {
    status: `An <a href="https://kanekos.neocities.org/gallery/#animation">animation gallery</a> has been added, as well as some minor updates to the home page and about page`,
    date: "03/10/2026",
  },
  {
    status: `Some new art added to the <a href="https://kanekos.neocities.org/gallery/">gallery</a> as well as a new character design section`,
    date: "30/09/2026",
  },
  {
    status: `<a href="https://kanekos.neocities.org/guestbook/">Guestbook</a> page is back! Messages are much appreciated ^^`,
    date: "28/09/2026",
  },
  {
    status: `Added a status feed to my <a href="https://kanekos.neocities.org/blog/">blog page</a>`,
    date: "26/09/2026",
  },
  {
    status: `Added a <a href="https://kanekos.neocities.org/links/">links page</a>`,
    date: "20/09/2026",
  },
  {
    status: `Published page for my visual novel - <a href="https://kanekos.neocities.org/vampire-vn/">How (Not) To Kill a Vampire Lord</a>`,
    date: "13/03/2026",
  },
  {
    status: `Removed Christmas theme and <a href="https://kanekos.neocities.org/blog/posts/2026-02-02-Small-Life-Update/">updated blog post</a>. Also tried using Github Actions to deploy blog. My Guestbook isn't working any more either so I'm removing it until I can switch to using a different system (most likely the same comment system on my blog).`,
    date: "02/02/2026",
  },
  {
    status: `Added a <a href="https://kanekos.neocities.org/blog/">new blog page!</a>`,
    date: "14/12/2025",
  },
  {
    status: `Add tooltips and other small changes to <a href="https://kanekos.neocities.org/about/">about me page</a>`,
    date: "10/12/2025",
  },
  {
    status: `Updated not found page and fixed issue with status cafe speech bubble when menu is open`,
    date: "04/12/2025",
  },
  {
    status: `I can now reply to messages in the <a href="https://kanekos.neocities.org/guestbook/">guestbook</a>!`,
    date: "02/12/2025",
  },
  {
    status: `Integrated live2d on <a href="https://kanekos.neocities.org/about/">about me page</a>, revamped todo list (try to click and drag!)`,
    date: "30/11/2025",
  },
  {
    status: `Added <a href="https://kanekos.neocities.org/about/">about me page</a>`,
    date: "29/11/2025",
  },
  {
    status: `Updated design for <a href="https://kanekos.neocities.org/phainon-shrine/">shrine page</a>`,
    date: "18/11/2025",
  },
  {
    status: `Added some new art to the <a href="https://kanekos.neocities.org/gallery/#comics">gallery</a>!`,
    date: "17/11/2025",
  },
  {
    status: `Dynamically load to do list, add back to home button to <a href="https://kanekos.neocities.org/dressup/">dress up game page</a>`,
    date: "03/11/2025",
  },
  {
    status: `Added some extra stuff to <a href="https://kanekos.neocities.org/phainon-shrine/">shrine page</a>, added site button and neocities links, dynamically load changelog`,
    date: "02/11/2025",
  },
  {
    status: `Added a <a href="https://kanekos.neocities.org/phainon-shrine/">shrine page</a>`,
    date: "29/10/2025",
  },
  {
    status: `Integrated <a href="https://status.cafe/users/kanekos">status.cafe</a> - try hovering over the cat at the top of the page! + added <a href="https://kanekos.neocities.org/guestbook/">guestbook page</a>`,
    date: "11/09/2025",
  },
  {
    status: `Added placeholder speech bubble for status message`,
    date: "09/09/2025",
  },
  {
    status: `Styled to do list, added links box, made sidebar button sticky, changed background pattern. Migrated gallery over (although images are still hosted externally on my github pages site)`,
    date: "07/09/2025",
  },
  {
    status: `The website revamp begins. Added new dress up game page and updated home page. Temporarily removing sketch log page.`,
    date: "06/09/2025",
  },
  {
    status: `Added WIP home page and sketch log page.`,
    date: "05/05/2022",
  },
  {
    status: `This website is created.`,
    date: "29/04/2022",
  },
];

const todo = [
  {
    label: "Set up deployment workflow",
    status: "",
  },
  {
    label: "Apply to some webrings",
    status: "",
  },
  {
    label: "Add filter function to gallery",
    status: "",
  },
  {
    label: "Create archive page",
    status: "",
  },
  {
    label: "Add a last updated feature to OC Gallery",
    status: "",
  },
  {
    label: "Add more OCs to OC Gallery",
    status: "",
  },
  {
    label: "Make some kind of links/ webring page",
    status: "completed",
  },
  {
    label: "OC page",
    status: "completed",
  },
  {
    label: "Make new game page",
    status: "completed",
  },
  {
    label: "Add noticeboard to home page",
    status: "completed",
  },
  {
    label: "Adjust home page directory UI",
    status: "completed",
  },
  {
    label: "Adjust blog UI",
    status: "completed",
  },
  {
    label: "Revamp sketch log page",
    status: "completed",
  },
  {
    label: "Add animation gallery",
    status: "completed",
  },
  {
    label: "Fix guestbook page",
    status: "completed",
  },
  {
    label: "Status feed for blog",
    status: "completed",
  },
  {
    label: "Update links",
    status: "completed",
  },
  {
    label: "Add side bar to other pages",
    status: "completed",
  },
  {
    label: "Dynamically load todo and change log",
    status: "completed",
  },
  {
    label: "Add more stuff to shrine page",
    status: "completed",
  },
  {
    label: "Update links in about page",
    status: "completed",
  },
  {
    label: "Integrate interactive live2D model",
    status: "completed",
  },
  {
    label: "Revamp to-do list design",
    status: "completed",
  },
];

const otherNews = [];

const featuredArt = [
  "https://kanekos99.github.io/gallery/assets/artwork/original/illustrations/Az_card_front_v3.png",
  "https://kanekos99.github.io/gallery/assets/artwork/original/illustrations/Tarot_Colour.png",
  "https://kanekos99.github.io/gallery/assets/artwork/original/illustrations/vampire_vn.png",
];
