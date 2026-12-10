// src/data/galleries/cabilla.js

const photoMetadata = {
  "01": {
    alt: "Moss-covered trees surrounded by ferns",
    caption: "Peak summer canopy and a dense fern and moss understory capture the high-moisture microclimate of the valley floor.",
    photographer: "Wild Clocks",
  },

  "02": {
    alt: "Single oak at the top of the Tor, surrounded by ferns",
    caption: "Perched on the tor’s most exposed point, a gnarled oak reflects the influence of wind and weather on the woodland's distinctive form.",
    photographer: "Wild Clocks",
  },

  "03": {
    alt: "The river Bedalder winding through the valley floor",
    caption: "The River Bedalder (from the Cornish for “sweet water”) winds through the valley floor, tumbling over moss-covered granite boulders.",
    photographer: "Wild Clocks",
  },

  "04": {
    alt: "Looking across the woodland through a canopy of oak trees",
    caption:
      "Looking out from the tor across a steep, unbroken wooded valley, the oaks plunging down the sides before rising across the opposite slope.",
    photographer: "Wild Clocks",
  },

    "05": {
    alt: "Looking down across the wooded valley in spring",
    caption: "Spore-bearing mosses, foliose lichens and a young polypody fern share a moisture-rich habitat on a tree branch beneath the summer canopy.",
    photographer: "Eloise Evans@TYT",
  },

    "06": {
    alt: "Lichen-encrusted mature oaks stand barely taller than a person",
    caption: "Shaped by years of wind exposure, these wizened, lichen-encrusted oaks stand barely taller than a person.",
    photographer: "Wild Clocks",
  },

  "07": {
    alt: "Lichens hanging from woodland branches",
    caption: "Pendant beard lichens hang from hazel twigs. Sensitive to atmospheric pollution, they are valuable indicators of woodland air quality.",
    photographer: "Cabilla",
  },

    "08": {
    alt: "Evergreen common polypody ferns root directly into thick moss",
    caption: "Evergreen common polypody ferns grow directly from thick cushions of moss along the branches of a mature oak.",
    photographer: "Eloise Evans@TYT",
  },

    "09": {
    alt: "Gnarled oaks form an overarching summer canopy above an unbroken carpet of ferns",
    caption: "Rising through the woodland toward the tor, gnarled oaks form an overarching canopy above a dense carpet of ferns — an iconic expression of the shaded, high-humidity microclimate that defines Cabilla.",
    photographer: "Wild Clocks",
  },

    "10": {
    alt: "Sunlight filters through the oak canopy",
    caption: "Sunlight filters through the oak canopy on a warm summer day, illuminating the ferns beneath the woodland's protective shade.",
    photographer: "Wild Clocks",
  },

    "11": {
    alt: "Restoration of adjacent farmland",
    caption: "Thousands of young trees, predominantly native oaks, mark the restoration of neighbouring fields and the gradual expansion of temperate rainforest.",
    photographer: "Wild Clocks",
  },

    "12": {
    alt: "Wood sorrel emerges through a thick cushion of mosses",
    caption: "Delicate wood sorrel leaves emerge through a thick cushion of mosses and other bryophytes on the woodland floor.",
    photographer: "Wild Clocks",
  },

    "13": {
    alt: "Tiered brackets of hairy curtain crust colonize dead hardwood",
    caption: "Overlapping brackets of hairy curtain crust colonise dead hardwood, contributing to the decomposition and recycling of woodland material.",
    photographer: "Cabilla",
  },

    "14": {
    alt: "Looking down across the wooded valley in spring",
    caption: "Early-leafing trees create a patchwork of spring green, while moss-draped Atlantic oaks remain in the early stages of budburst.",
    photographer: "Wild Clocks",
  },
};

export const cabillaGallery = {
  title: "A portrait of Cabilla",

  photos: Array.from({ length: 14 }, (_, index) => {
    const number = String(index + 1).padStart(2, "0");

    return {
      id: `cabilla-${number}`,
      src: `/images/galleries/cabilla/${number}.webp`,
      alt: `Cabilla woodland photograph ${index + 1}`,
      caption: "",
      photographer: "",
      ...photoMetadata[number],
    };
  }),

  fundraising: {
    title: "Supporting the future of rainforest research",
    description: {
    before: "Help the ",
    emphasis: "Thousand Year Trust",
    after:
    " establish a research station at Cabilla, dedicated to understanding and protecting Britain's temperate rainforests.",
},
    linkLabel: "Support the research station",
    link: "https://thousandyeartrust.org/station/?utm_source=chatgpt.com",
  },
};