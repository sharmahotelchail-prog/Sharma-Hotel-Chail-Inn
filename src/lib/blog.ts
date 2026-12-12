import { HOTEL } from "@/lib/hotel";
import mountainHotel from "@/assets/mountain-hotel.png";
import terraceView from "@/assets/terrace-view.png";
import roomBalcony from "@/assets/room-balcony.png";

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  keywords: string[];
  image: string;
  imageAlt: string;
  sections: { heading: string; paragraphs: string[] }[];
};

const siteUrl = "https://www.sharmahotelchailinn.com";

export const blogPosts: BlogPost[] = [
  {
    slug: "best-places-to-visit-in-chail",
    title: "10 Best Places to Visit in Chail, Himachal Pradesh (2026 Guide)",
    description:
      "Planning a trip to Chail? Discover the 10 best places to visit in Chail — Chail Wildlife Sanctuary, Chail Palace, the world's highest cricket ground, Kali Ka Tibba and more — with travel tips from Sharma Hotel Chail Inn.",
    date: "2026-12-01",
    readTime: "6 min read",
    keywords: [
      "places to visit in Chail",
      "Chail tourist places",
      "best hotel in Chail",
      "Chail sightseeing",
      "things to do in Chail",
    ],
    image: mountainHotel,
    imageAlt: "Himalayan valley views around Chail, Himachal Pradesh",
    sections: [
      {
        heading: "Why Chail Should Be Your Next Hill Trip",
        paragraphs: [
          "Chail is one of Himachal Pradesh's quietest hill stations — a small town wrapped in deodar and pine forests, about 45 km from Solan and 63 km from Shimla. Unlike its crowded neighbours, Chail moves slowly, which is exactly why travellers who want peace keep coming back.",
          "Staying at Sharma Hotel Chail Inn puts you within walking distance of the Chail Wildlife Sanctuary and a short drive from every major sight in town. Here are the places our guests love most.",
        ],
      },
      {
        heading: "1. Chail Wildlife Sanctuary (500 m from our door)",
        paragraphs: [
          "Minutes from the hotel, this sanctuary covers over 10,000 hectares of forest and is home to Himalayan black bear, sambar, barking deer and hundreds of bird species. Early morning walks are the best time to spot wildlife and enjoy the mist moving through the deodars.",
        ],
      },
      {
        heading: "2. Chail Palace",
        paragraphs: [
          "The former summer palace of the Maharaja of Patiala sits in manicured grounds with log-hut cottages, a charming library and views over the valley. The architecture alone is worth the visit — a blend of Himalayan timber work and colonial style.",
        ],
      },
      {
        heading: "3. The World's Highest Cricket Ground",
        paragraphs: [
          "Built in 1893 at about 2,444 metres, the cricket ground at Chail is recognised as the highest in the world. Surrounded by towering deodars, it is now used as a school ground, but visitors can walk along its edge for one of the best photo stops in town.",
        ],
      },
      {
        heading: "4. Kali Ka Tibba",
        paragraphs: [
          "Perched on a hilltop dedicated to Goddess Kali, this temple offers a 360-degree panorama of the Snowy peaks and the Solan valley. Sunrise and sunset here are unforgettable, and the drive through pine forest is beautiful in itself.",
        ],
      },
      {
        heading: "5. Siddh Baba Ka Mandir",
        paragraphs: [
          "A small, peaceful temple on the road between the palace and the cricket ground. Locals believe the deity protects Chail valley. The view from the clearing around it is lovely in the late afternoon light.",
        ],
      },
      {
        heading: "6. Sadhupul Lake & Bridge",
        paragraphs: [
          "About halfway between Chail and Solan, Sadhupul is a shallow stream with a small lake and famous roadside maggi-and-chai stalls. Families love stopping here on the drive — kids can play in the water while you drink tea above the stream.",
        ],
      },
      {
        heading: "7. Gaura Nature Park & Rope Way",
        paragraphs: [
          "A quiet forest park with walking trails, a children's play area and seasonal birdlife. It is an easy, family-friendly outing close to town, and the elevated views over the valley are a bonus.",
        ],
      },
      {
        heading: "8. Forest Walks Around Dunti Village",
        paragraphs: [
          "Our hotel sits in Dunti village, which means the best walking trails start right at the gate. Ask at the front desk for the morning loop through the pines — it takes about an hour and passes viewpoints most tourists never find.",
        ],
      },
      {
        heading: "9. Kufri Day Trip",
        paragraphs: [
          "If you want a busier day out, Kufri with its famous viewpoints and Himalayan Nature Park is about 40 km away on the Shimla road. Leave early, enjoy the sights, and return to the quiet of Chail by evening.",
        ],
      },
      {
        heading: "10. Shimla Day Trip",
        paragraphs: [
          "Shimla's Mall Road, Ridge and Jakhoo Temple are all doable as a day trip from Chail — roughly 1.5 to 2 hours each way. Many of our guests base themselves here for the peace and hop over to Shimla for a day of city buzz.",
        ],
      },
      {
        heading: "Where to Stay in Chail",
        paragraphs: [
          `For all of these sights, Sharma Hotel Chail Inn is a comfortable, family-run base with clean rooms, private balconies, mountain views, an on-site restaurant and free parking. Message us on WhatsApp or call ${HOTEL.phoneDisplay} to check availability — we reply fast.`,
        ],
      },
    ],
  },
  {
    slug: "best-time-to-visit-chail",
    title: "Best Time to Visit Chail: Month-by-Month Weather Guide",
    description:
      "What is the best time to visit Chail, Himachal Pradesh? Our month-by-month guide covers weather, snow, crowds and prices — so you can pick the perfect dates for your Chail hotel booking.",
    date: "2026-12-05",
    readTime: "5 min read",
    keywords: [
      "best time to visit Chail",
      "Chail weather",
      "snowfall in Chail",
      "Chail in December",
      "Chail tourist season",
    ],
    image: terraceView,
    imageAlt: "Terrace view over the Himalayan valley at Chail in soft evening light",
    sections: [
      {
        heading: "Short Answer: March to June, and December for Snow",
        paragraphs: [
          "Chail is a year-round destination, but the sweet spots are spring-to-summer (March–June) for clear views and pleasant days, and winter (late December–January) for a chance of snow. Here is how each season feels on the ground.",
        ],
      },
      {
        heading: "March to June — Peak Season, Perfect Weather",
        paragraphs: [
          "Days are mild (15–25°C), nights are cool, and the sky is usually clear enough for long mountain views. This is the most popular time to visit, so book your rooms a few weeks ahead — especially balconies facing the valley.",
          "April brings fresh greenery and blooming rhododendrons; May and June are ideal for families during school holidays.",
        ],
      },
      {
        heading: "July to September — Monsoon, Green and Quiet",
        paragraphs: [
          "The hills turn intensely green and the crowds disappear, but expect rain on and off, misty views and occasional wet roads. Rates drop and the forest around the hotel smells incredible. Carry a light rain jacket and good walking shoes.",
        ],
      },
      {
        heading: "October to November — Crisp Views, Fewer Crowds",
        paragraphs: [
          "Arguably the best-kept secret: post-monsoon air is at its clearest, so the white peaks on the horizon show up beautifully in photos. Days are cool, nights are cold, and the valley is calm before the winter rush.",
        ],
      },
      {
        heading: "December to February — Winter, Mist and Snow",
        paragraphs: [
          "Chail gets cold (0–12°C) and occasionally sees snowfall, usually between late December and January. The town turns magical under a dusting of white, and our rooms stay warm and cosy. Pack heavy layers, and check the road conditions if a snowstorm is forecast.",
        ],
      },
      {
        heading: "Planning Your Stay",
        paragraphs: [
          `Whenever you come, Sharma Hotel Chail Inn keeps hot water, heating, Wi-Fi and home-style food ready. Message us on WhatsApp with your dates and we will tell you honestly what the weather is doing and what to pack. Call ${HOTEL.phoneDisplay} or check availability on our contact page.`,
        ],
      },
    ],
  },
  {
    slug: "how-to-reach-chail-from-delhi-and-chandigarh",
    title: "How to Reach Chail from Delhi & Chandigarh (Route, Bus, Train, Cab)",
    description:
      "How to reach Chail, Himachal Pradesh from Delhi or Chandigarh — exact road route, distance, best stops on the way, bus and train options, and cab tips from the team at Sharma Hotel Chail Inn.",
    date: "2026-12-08",
    readTime: "5 min read",
    keywords: [
      "how to reach Chail",
      "Delhi to Chail",
      "Chandigarh to Chail",
      "Chail distance",
      "Chail road route",
    ],
    image: roomBalcony,
    imageAlt: "Himalayan hill road leading toward Chail, Himachal Pradesh",
    sections: [
      {
        heading: "Where Exactly Is Chail?",
        paragraphs: [
          "Chail sits in the Solan district of Himachal Pradesh at about 2,250 metres — 63 km from Shimla, 45 km from Solan, and roughly 110 km from Chandigarh. There is no airport or railway station in Chail itself, so the last leg is always by road.",
        ],
      },
      {
        heading: "Delhi to Chail by Road (Approx. 350 km, 7–8 hrs)",
        paragraphs: [
          "The usual route is Delhi → Ambala → Zirakpur → Panchkula → Kalka → Solan → Kandaghat → Chail. The Himalayan Expressway makes the first half fast; the hills begin after Kalka. The final climb from Kandaghat to Chail is narrow but beautifully forested — drive slow and enjoy it.",
          "Leave Delhi by 5–6 am to reach Chail by afternoon with daylight to spare, stopping at Sadhupul for tea by the stream on the way.",
        ],
      },
      {
        heading: "Chandigarh to Chail (Approx. 110 km, 3–4 hrs)",
        paragraphs: [
          "This is the easiest drive: Chandigarh → Panchkula → Kalka → Solan → Kandaghat → Chail. Most of it is highway, and the last hour is the scenic climb. Perfect for a weekend trip — leave Saturday morning, stay the night, drive back Sunday evening.",
        ],
      },
      {
        heading: "By Train",
        paragraphs: [
          "The nearest broad-gauge station is Chandigarh (about 110 km) and the closest narrow-gauge stop is Kandaghat (about 30 km), on the UNESCO-listed Kalka–Shimla toy train line. The toy train from Kalka to Kandaghat is a wonderful slow climb through pine tunnels — then take a taxi for the final 30 km.",
        ],
      },
      {
        heading: "By Air",
        paragraphs: [
          "Chandigarh Airport (IXC) is the most practical — about 3.5 to 4 hours away by taxi. Shimla's Jubbarhatti Airport has limited connectivity and is farther for most travellers.",
        ],
      },
      {
        heading: "By Bus",
        paragraphs: [
          "HRTC and private buses run from Delhi and Chandigarh to Solan or Kandaghat. From Kandaghat, local taxis cover the last stretch to Chail in under an hour. Book Volvo tickets to Solan in advance during peak season.",
        ],
      },
      {
        heading: "Parking & Arrival at Our Hotel",
        paragraphs: [
          `Sharma Hotel Chail Inn has free private on-site parking, so driving up is easy. Share your route and expected arrival time on WhatsApp (${HOTEL.phoneDisplay}) and we will keep the kettle on. If roads are wet or foggy, call us for live conditions before the final climb.`,
        ],
      },
    ],
  },
];

export function blogPostUrl(slug: string) {
  return `${siteUrl}/blog/${slug}`;
}
