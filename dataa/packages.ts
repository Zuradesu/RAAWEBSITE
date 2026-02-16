// dataa/packages.ts

export type TourPackage = {
  id: string;
  tag: string;
  rating: number;
  title: string;
  location: string;
  duration: string;
  minPeople: string;
  startPrice: string;
  image: string;
  details: {
    shortDescription: string;
    longDescription: string;
    itinerary: {
      day: string;
      activities: string[];
    }[];
    includes: string[];
    excludes: string[];
    notes: string[];
  };
};

export const packages: TourPackage[] = [
  {
    id: "paket-a",
    tag: "Adventure",
    rating: 4.8,
    title: "Paket A – Lorem Adventure",
    location: "Lorem · Ipsum",
    duration: "3 hari 2 malam",
    minPeople: "Min 2 orang",
    startPrice: "Rp 1.250.000",
    image: "/paket/dummy-a.jpg",
    details: {
      shortDescription: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      longDescription:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      itinerary: [
        {
          day: "Hari 1 – Lorem",
          activities: ["Lorem ipsum dolor sit amet.", "Consectetur adipiscing elit."],
        },
        {
          day: "Hari 2 – Ipsum",
          activities: ["Sed do eiusmod tempor incididunt.", "Ut labore et dolore magna aliqua."],
        },
        {
          day: "Hari 3 – Dolor",
          activities: ["Ut enim ad minim veniam.", "Ex ea commodo consequat."],
        },
      ],
      includes: ["Lorem ipsum", "Dolor sit amet", "Consectetur"],
      excludes: ["Adipiscing elit", "Sed do eiusmod"],
      notes: ["Lorem ipsum dolor sit amet.", "Ut enim ad minim veniam."],
    },
  },
  {
    id: "paket-b",
    tag: "Culture",
    rating: 4.7,
    title: "Paket B – Lorem Culture",
    location: "Dolor · Sit",
    duration: "2 hari 1 malam",
    minPeople: "Min 4 orang",
    startPrice: "Rp 850.000",
    image: "/paket/dummy-b.jpg",
    details: {
      shortDescription: "Lorem ipsum dolor sit amet, sed do eiusmod tempor.",
      longDescription:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis.",
      itinerary: [
        {
          day: "Hari 1 – Lorem",
          activities: ["Lorem ipsum dolor sit amet.", "Risus commodo viverra."],
        },
        {
          day: "Hari 2 – Ipsum",
          activities: ["Maecenas accumsan lacus.", "Vel facilisis lorem."],
        },
      ],
      includes: ["Lorem", "Ipsum", "Dolor"],
      excludes: ["Sit", "Amet"],
      notes: ["Lorem ipsum sit amet.", "Consectetur adipiscing elit."],
    },
  },
  {
    id: "paket-c",
    tag: "Beach",
    rating: 4.9,
    title: "Paket C – Lorem Beach",
    location: "Amet · Consectetur",
    duration: "4 hari 3 malam",
    minPeople: "Min 2 orang",
    startPrice: "Rp 2.100.000",
    image: "/paket/dummy-c.jpg",
    details: {
      shortDescription: "Lorem ipsum dolor sit amet, ut labore et dolore.",
      longDescription:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      itinerary: [
        {
          day: "Hari 1 – Lorem",
          activities: ["Lorem ipsum dolor sit amet.", "Duis aute irure dolor."],
        },
        {
          day: "Hari 2 – Ipsum",
          activities: ["In reprehenderit in voluptate.", "Velit esse cillum."],
        },
        {
          day: "Hari 3 – Dolor",
          activities: ["Eu fugiat nulla pariatur.", "Excepteur sint occaecat."],
        },
        {
          day: "Hari 4 – Sit",
          activities: ["Cupidatat non proident.", "Sunt in culpa qui officia."],
        },
      ],
      includes: ["Lorem ipsum", "Dolor sit", "Amet"],
      excludes: ["Consectetur", "Adipiscing"],
      notes: ["Lorem ipsum dolor.", "Sed do eiusmod tempor."],
    },
  },
  {
    id: "paket-d",
    tag: "Nature",
    rating: 4.6,
    title: "Paket D – Lorem Nature",
    location: "Elit · Tempor",
    duration: "1 hari",
    minPeople: "Min 6 orang",
    startPrice: "Rp 450.000",
    image: "/paket/dummy-d.jpg",
    details: {
      shortDescription: "Lorem ipsum dolor sit amet, quis nostrud exercitation.",
      longDescription:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet.",
      itinerary: [
        {
          day: "Hari 1 – Lorem",
          activities: ["Lorem ipsum dolor sit amet.", "Praesent libero sed cursus."],
        },
      ],
      includes: ["Lorem", "Ipsum"],
      excludes: ["Dolor", "Sit"],
      notes: ["Lorem ipsum.", "Nulla quis sem."],
    },
  },
];
