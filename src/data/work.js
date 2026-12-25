// SAMPLE VIDEOS: every /sample/ file is free stock footage from coverr.co, not
// my work. Replace them all before sharing the site, then delete public/sample.
//
// The four kinds of work. Each one is on the home page and, once it
// has videos, a page of its own at /work/<slug>.
//
// text     : one line under the title
// headline : the title of its article
// article  : the opening paragraph
// wide   : true for 16:9 videos, leave out for vertical 9:16
// videos : leave empty and the panel says "Coming soon". Each video is
//   {
//     title: "Video title",
//     url: "https://youtube.com/shorts/...",  YouTube, Vimeo, a file such as
//                                             "/work/clip.mp4", or any other link
//     image: "/work/clip.jpg",                optional, YouTube has its own
//     note: "Edit, color, sound",             optional
//     chapters: [["0:00", "Opening"]],        optional
//   }
export const work = [
  {
    slug: "talking-head",
    title: "Talking head",
    headline: "Face to face",
    article: "One person, one lens, and nowhere to hide. A good talking head keeps the breath before the answer and drops everything that only fills time. The cut should feel like listening to someone who gets to the point.",
    text: "People talking to camera, cut tight so nobody drifts off.",
    videos: [
      {
        title: "Forest interview",
        url: "/sample/talking-1.mp4",
        image: "/sample/talking-1.jpg",
        note: "Sample",
      },
      {
        title: "Coffee shop chat",
        url: "/sample/talking-2.mp4",
        image: "/sample/talking-2.jpg",
        note: "Sample",
      },
      {
        title: "Studio portrait",
        url: "/sample/talking-3.mp4",
        image: "/sample/talking-3.jpg",
        note: "Sample",
      },
    ],
  },
  {
    slug: "motion-graphics",
    title: "Motion graphics",
    headline: "Things that move",
    article: "Type, shapes and light can say in two seconds what a sentence takes ten to explain. The trick is rhythm: every element arrives for a reason, stays long enough to be read, and leaves before it is noticed.",
    text: "Titles, shapes and light that give an idea some rhythm.",
    videos: [
      {
        title: "Projected type",
        url: "/sample/motion-1.mp4",
        image: "/sample/motion-1.jpg",
        note: "Sample",
      },
      {
        title: "Blue glitter",
        url: "/sample/motion-2.mp4",
        image: "/sample/motion-2.jpg",
        note: "Sample",
      },
      {
        title: "Red neon",
        url: "/sample/motion-3.mp4",
        image: "/sample/motion-3.jpg",
        note: "Sample",
      },
    ],
  },
  {
    slug: "organic-social-content",
    title: "Organic social content",
    headline: "Made by a person",
    article: "The posts people save rarely look like adverts. They look like something a friend filmed on the way home. Keeping that feeling in the edit takes more care than polishing it away.",
    text: "Everyday posts that feel made by a person, not an ad.",
    videos: [
      {
        title: "Festive makeup",
        url: "/sample/organic-1.mp4",
        image: "/sample/organic-1.jpg",
        note: "Sample",
      },
      {
        title: "Polaroid day",
        url: "/sample/organic-2.mp4",
        image: "/sample/organic-2.jpg",
        note: "Sample",
      },
      {
        title: "Market find",
        url: "/sample/organic-3.mp4",
        image: "/sample/organic-3.jpg",
        note: "Sample",
      },
    ],
  },
  {
    slug: "longform",
    title: "Longform",
    headline: "Worth the long way",
    article: "A longer film has to earn every minute. It opens on a question, gives the viewer a reason to stay, and changes pace before anyone reaches for the next video.",
    text: "Longer stories with a pace that keeps people to the end.",
    wide: true,
    videos: [
      {
        title: "Vlog by the sea",
        url: "/sample/longform-1.mp4",
        image: "/sample/longform-1.jpg",
        note: "Sample",
      },
      {
        title: "Behind the makeup",
        url: "/sample/longform-2.mp4",
        image: "/sample/longform-2.jpg",
        note: "Sample",
      },
      {
        title: "Morning at the coast",
        url: "/sample/longform-3.mp4",
        image: "/sample/longform-3.jpg",
        note: "Sample",
      },
    ],
  },
];
