// SAMPLE VIDEOS: every /sample/ file is free stock footage from coverr.co, not
// my work. Replace them all before sharing the site, then delete public/sample.
//
// The four kinds of work. Each one is a mode on the camera dial and has a page
// of its own at /work/<slug>.
//
// text   : one line under the title
// wide   : true for 16:9 videos, leave out for vertical 9:16
// videos : leave empty and the camera says so. Each video is
//   {
//     title: "Video title",
//     url: "https://youtube.com/shorts/...",  YouTube, Vimeo, a file such as
//                                             "/work/clip.mp4", or any other link
//     image: "/work/clip.jpg",                optional, YouTube has its own
//     note: "Edit, color, sound",             optional
//     backdrop: ["/work/clip-wide.mp4",       optional, a 16:9 version that
//                "/work/clip-wide.jpg"],      fills a computer screen. Without
//                                             it a vertical video is shown
//                                             upright in the middle.
//     focus: [0.6, 0.35],                     optional, where the focus frame
//                                             rests, from the top left corner
//   }
export const work = [
  {
    slug: "talking-head",
    title: "Talking head",
    text: "People talking to camera, cut tight so nobody drifts off.",
    videos: [
      {
        title: "Forest interview",
        url: "/sample/talking-1.mp4",
        image: "/sample/talking-1.jpg",
        backdrop: ["/sample/talking-1-wide.mp4", "/sample/talking-1-wide.jpg"],
        focus: [0.53, 0.42],
        note: "Sample",
      },
      {
        title: "Coffee shop chat",
        url: "/sample/talking-2.mp4",
        image: "/sample/talking-2.jpg",
        backdrop: ["/sample/talking-2-wide.mp4", "/sample/talking-2-wide.jpg"],
        focus: [0.52, 0.32],
        note: "Sample",
      },
      {
        title: "Studio portrait",
        url: "/sample/talking-3.mp4",
        image: "/sample/talking-3.jpg",
        backdrop: ["/sample/talking-3-wide.mp4", "/sample/talking-3-wide.jpg"],
        focus: [0.52, 0.5],
        note: "Sample",
      },
    ],
  },
  {
    slug: "motion-graphics",
    title: "Motion graphics",
    text: "Titles, shapes and light that give an idea some rhythm.",
    videos: [
      {
        title: "Projected type",
        url: "/sample/motion-1.mp4",
        image: "/sample/motion-1.jpg",
        backdrop: ["/sample/motion-1-wide.mp4", "/sample/motion-1-wide.jpg"],
        focus: [0.5, 0.4],
        note: "Sample",
      },
      {
        title: "Blue glitter",
        url: "/sample/motion-2.mp4",
        image: "/sample/motion-2.jpg",
        backdrop: ["/sample/motion-2-wide.mp4", "/sample/motion-2-wide.jpg"],
        focus: [0.55, 0.4],
        note: "Sample",
      },
      {
        title: "Red neon",
        url: "/sample/motion-3.mp4",
        image: "/sample/motion-3.jpg",
        backdrop: ["/sample/motion-3-wide.mp4", "/sample/motion-3-wide.jpg"],
        focus: [0.52, 0.4],
        note: "Sample",
      },
    ],
  },
  {
    slug: "organic-social-content",
    title: "Organic social content",
    text: "Everyday posts that feel made by a person, not an ad.",
    videos: [
      {
        title: "Festive makeup",
        url: "/sample/organic-1.mp4",
        image: "/sample/organic-1.jpg",
        backdrop: ["/sample/organic-1-wide.mp4", "/sample/organic-1-wide.jpg"],
        focus: [0.55, 0.32],
        note: "Sample",
      },
      {
        title: "Polaroid day",
        url: "/sample/organic-2.mp4",
        image: "/sample/organic-2.jpg",
        backdrop: ["/sample/organic-2-wide.mp4", "/sample/organic-2-wide.jpg"],
        focus: [0.52, 0.45],
        note: "Sample",
      },
      {
        title: "Market find",
        url: "/sample/organic-3.mp4",
        image: "/sample/organic-3.jpg",
        backdrop: ["/sample/organic-3-wide.mp4", "/sample/organic-3-wide.jpg"],
        focus: [0.58, 0.3],
        note: "Sample",
      },
    ],
  },
  {
    slug: "longform",
    title: "Longform",
    text: "Longer stories with a pace that keeps people to the end.",
    wide: true,
    videos: [
      {
        title: "Behind the makeup",
        url: "/sample/longform-2.mp4",
        image: "/sample/longform-2.jpg",
        focus: [0.62, 0.35],
        note: "Sample",
      },
      {
        title: "Vlog by the sea",
        url: "/sample/longform-1.mp4",
        image: "/sample/longform-1.jpg",
        focus: [0.72, 0.3],
        note: "Sample",
      },
      {
        title: "Morning at the coast",
        url: "/sample/longform-3.mp4",
        image: "/sample/longform-3.jpg",
        focus: [0.6, 0.3],
        note: "Sample",
      },
    ],
  },
];

// What the camera sees when someone arrives, with the record button playing it.
// Swap it for your showreel.
export const showreel = {
  title: "Rooftop",
  url: "/sample/rooftop.mp4",
  image: "/sample/rooftop.jpg",
  note: "Sample",
  wide: true,
  focus: [0.55, 0.35],
};
