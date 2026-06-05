import type { ImageMetadata } from 'astro';

export interface GalleryItem {
  src: ImageMetadata;
  alt: string;
  caption: string;
}

export interface Gallery {
  id: string;
  heading: string;
  items: GalleryItem[];
}

const images = import.meta.glob<{ default: ImageMetadata }>(
  '../../img/**/*.{jpg,jpeg,png}',
  { eager: true }
);

function img(path: string): ImageMetadata {
  const key = `../../img/${path}`;
  const mod = images[key];
  if (!mod) {
    throw new Error(`Missing image: ${path}`);
  }
  return mod.default;
}

// Character models
export const charmodelsGalleries: Gallery[] = [
  {
    id: 'libot',
    heading: 'LiBot, the Little Robot',
    items: [
      {
        src: img('libot/libot_model_sheet.jpg'),
        alt: 'LiBot robot character model sheet — front, side, and back orthographic views',
        caption:
          'Model sheet for the main character of a robot game my IGDA group is making.',
      },
      {
        src: img('libot/libot_wireframe.jpg'),
        alt: 'LiBot robot 3D wireframe model',
        caption: 'Robot wireframe model.',
      },
      {
        src: img('libot/libot_clay.jpg'),
        alt: 'LiBot robot 3D clay render',
        caption: 'Robot clay model.',
      },
      {
        src: img('libot/libot_front.jpg'),
        alt: 'LiBot robot rendered front view with cel-shaded textures',
        caption:
          'Rendered in 3ds Max using cel-shaded format, the style the game is supposed to be.',
      },
      {
        src: img('libot/libot_angle.jpg'),
        alt: 'LiBot robot rendered three-quarter angle view',
        caption: 'Robot model angle view.',
      },
      {
        src: img('libot/libot_side.jpg'),
        alt: 'LiBot robot rendered side view',
        caption: 'Robot model side view.',
      },
      {
        src: img('libot/libot_back.jpg'),
        alt: 'LiBot robot rendered back view',
        caption: 'Robot model back view.',
      },
      {
        src: img('libot/libot_uvw_map.jpg'),
        alt: 'LiBot UV unwrap layout',
        caption: 'The entire UV map of the robot.',
      },
      {
        src: img('libot/libot_diffuse_map.jpg'),
        alt: 'LiBot diffuse texture map painted in Photoshop',
        caption: 'Diffuse texture map completed in Photoshop.',
      },
      {
        src: img('libot/libot_displacement_map.jpg'),
        alt: 'LiBot displacement texture map',
        caption: 'Displacement map.',
      },
      {
        src: img('libot/libot_normal_map.jpg'),
        alt: 'LiBot normal texture map',
        caption: 'Normal map.',
      },
    ],
  },
  {
    id: 'kawaii',
    heading: 'Kawaii, the Bunny',
    items: [
      {
        src: img('kawaii/kawaii_bunny_wireframe.jpg'),
        alt: 'Kawaii bunny 3D wireframe model',
        caption: 'Kawaii wireframe model.',
      },
      {
        src: img('kawaii/kawaii_bunny_clay.jpg'),
        alt: 'Kawaii bunny 3D clay render',
        caption: 'Kawaii clay model.',
      },
      {
        src: img('kawaii/kawaii_bunny_front.jpg'),
        alt: 'Kawaii bunny rendered front view',
        caption: 'Kawaii model front view.',
      },
      {
        src: img('kawaii/kawaii_bunny_angle.jpg'),
        alt: 'Kawaii bunny rendered three-quarter angle view',
        caption: 'Kawaii model angle view.',
      },
      {
        src: img('kawaii/kawaii_bunny_side.jpg'),
        alt: 'Kawaii bunny rendered side view',
        caption: 'Kawaii model side view.',
      },
      {
        src: img('kawaii/kawaii_bunny_back.jpg'),
        alt: 'Kawaii bunny rendered back view',
        caption: 'Kawaii model back view.',
      },
      {
        src: img('kawaii/kawaii_bunny_diffuse_map.jpg'),
        alt: 'Kawaii bunny diffuse texture map painted in Photoshop',
        caption: 'Diffuse texture map completed in Photoshop.',
      },
      {
        src: img('kawaii/kawaii_bunny_specular_map.jpg'),
        alt: 'Kawaii bunny specular texture map',
        caption: 'Specular map.',
      },
      {
        src: img('kawaii/kawaii_bunny_normal_map.jpg'),
        alt: 'Kawaii bunny normal texture map',
        caption: 'Normal map.',
      },
    ],
  },
  {
    id: 'grim',
    heading: 'Grim',
    items: [
      {
        src: img('grim/grim_concept_orig.jpg'),
        alt: 'Grim character concept sketch',
        caption:
          'Concept completed in a joint effort by a member and me for a 24 hour Game Jam held specifically for our school.',
      },
      {
        src: img('grim/grim_wire_orig.jpg'),
        alt: 'Grim character 3D wireframe model',
        caption: 'Wireframe model of the Grim.',
      },
      {
        src: img('grim/grim_clay_orig.jpg'),
        alt: 'Grim character 3D clay render',
        caption: 'Clay model of the Grim.',
      },
      {
        src: img('grim/grim_texture_front_orig.jpg'),
        alt: 'Grim character textured front view',
        caption: 'Textured model of the Grim (front).',
      },
      {
        src: img('grim/grim_texture_side_orig.jpg'),
        alt: 'Grim character textured side view',
        caption: 'Textured model of the Grim (side).',
      },
      {
        src: img('grim/grim_texture_back_orig.jpg'),
        alt: 'Grim character textured back view',
        caption: 'Textured model of the Grim (back).',
      },
    ],
  },
  {
    id: 'despair',
    heading: 'Despair Model',
    items: [
      {
        src: img('despair/despair_concept_orig.jpg'),
        alt: 'Despair boss character concept model sheet',
        caption:
          'Concept model sheet for Despair, one of the bosses in The Last Nightmare.',
      },
      {
        src: img('despair/despair_wire_orig.jpg'),
        alt: 'Despair character 3D wireframe model',
        caption: 'Wireframe model of Despair.',
      },
      {
        src: img('despair/despair_clay_orig.jpg'),
        alt: 'Despair character 3D clay render',
        caption: 'Clay model of Despair.',
      },
      {
        src: img('despair/despair_texture_front_orig.jpg'),
        alt: 'Despair character textured front view',
        caption: 'Textured model of Despair (front).',
      },
      {
        src: img('despair/despair_texture_side_orig.jpg'),
        alt: 'Despair character textured side view',
        caption: 'Textured model of Despair (side).',
      },
      {
        src: img('despair/despair_texture_back_orig.jpg'),
        alt: 'Despair character textured back view',
        caption: 'Textured model of Despair (back).',
      },
    ],
  },
  {
    id: 'swyvern',
    heading: 'Swyvern',
    items: [
      {
        src: img('swyvern/swyvern_concept_orig.jpg'),
        alt: 'Swyvern dragon character concept sketch',
        caption:
          'Concept by another member of my IGDA group for The Last Nightmare game.',
      },
      {
        src: img('swyvern/swyvern_wire_orig.png'),
        alt: 'Swyvern dragon 3D wireframe model',
        caption: 'Wireframe model of Swyvern.',
      },
      {
        src: img('swyvern/swyvern_clay_orig.png'),
        alt: 'Swyvern dragon 3D clay render',
        caption: 'Clay model of Swyvern.',
      },
    ],
  },
  {
    id: 'fairy',
    heading: 'Chantelle, the Toadstool Fairy',
    items: [
      {
        src: img('fairy/toadstool_fairy_sketch_orig.jpg'),
        alt: 'Chantelle toadstool fairy concept model sheet',
        caption: 'Concept model sheet. Digital.',
      },
      {
        src: img('fairy/toadstool_fairy_wire_orig.jpg'),
        alt: 'Chantelle toadstool fairy 3D wireframe model',
        caption: 'Wireframe model for Chantelle.',
      },
      {
        src: img('fairy/toadstool_fairy_clay_orig.jpg'),
        alt: 'Chantelle toadstool fairy 3D clay render',
        caption: 'Clay model for Chantelle.',
      },
    ],
  },
];

// Asset models
export const assetmodelsGalleries: Gallery[] = [
  {
    id: 'gocar',
    heading: 'GoCar Model',
    items: [
      {
        src: img('go_car/go_car_wire_orig.jpg'),
        alt: 'GoCar tourist vehicle 3D wireframe model',
        caption:
          'The GoCar is a vehicle mainly used by tourists in my city. Wireframe model.',
      },
      {
        src: img('go_car/go_car_clay_orig.jpg'),
        alt: 'GoCar tourist vehicle 3D clay render',
        caption: 'Clay model of the GoCar.',
      },
      {
        src: img('go_car/go_car_color_orig.jpg'),
        alt: 'GoCar tourist vehicle fully textured render',
        caption: 'Fully textured GoCar model.',
      },
    ],
  },
  {
    id: 'bazooka',
    heading: 'Bazooka Model',
    items: [
      {
        src: img('bazooka/bazooka_wire_orig.jpg'),
        alt: 'Bazooka 3D wireframe model',
        caption: 'Wireframe model of the bazooka.',
      },
      {
        src: img('bazooka/bazooka_clay_orig.jpg'),
        alt: 'Bazooka 3D clay render',
        caption: 'Clay model of the bazooka.',
      },
      {
        src: img('bazooka/bazooka_color_orig.jpg'),
        alt: 'Bazooka fully textured render with camouflaged metallic finish',
        caption:
          'Fully textured bazooka with a camouflaged, rustic, metallic look.',
      },
    ],
  },
  {
    id: 'shack',
    heading: 'Shack Model',
    items: [
      {
        src: img('shack/shack_wire_orig.jpg'),
        alt: 'Wooden shack 3D wireframe model',
        caption: 'Wireframe model of a shack.',
      },
      {
        src: img('shack/shack_clay_orig.jpg'),
        alt: 'Wooden shack 3D clay render',
        caption: 'Clay model of the shack.',
      },
      {
        src: img('shack/shack_color_orig.jpg'),
        alt: 'Wooden shack fully textured render',
        caption: 'Fully textured shack.',
      },
    ],
  },
];

// Concept art (single gallery)
export const conceptArtGallery: Gallery = {
  id: 'conceptart',
  heading: 'Concept Art & Sketches',
  items: [
    {
      src: img('concept_art/original/chance_among_the_flowers_orig.jpg'),
      alt: 'Chance Among the Flowers — cover art for Imitation Fruit Literary Journal',
      caption:
        'Cover art for the 2015 issue of Imitation Fruit Literary Journal.',
    },
    {
      src: img('concept_art/original/libot_huds_orig.jpg'),
      alt: 'HUD design concepts for the LiBot game',
      caption: 'HUD design concepts for a game project.',
    },
    {
      src: img('concept_art/original/the_knife_orig.jpg'),
      alt: 'The Knife — pen, marker, and digital illustration',
      caption: 'The Knife. Pen, marker, and digital.',
    },
    {
      src: img('concept_art/original/zack_orig.jpg'),
      alt: 'Zack from Final Fantasy 7 rendered in black and white charcoal',
      caption:
        'Charcoal version of the Zack poster from Final Fantasy 7, for Drawing class.',
    },
    {
      src: img('concept_art/original/portrait_sketch_orig.jpg'),
      alt: 'Graphite life-drawing portrait study',
      caption: 'Life drawing practice. Graphite.',
    },
    {
      src: img('concept_art/original/model_sketch_orig.jpg'),
      alt: 'Graphite life-drawing figure study',
      caption: 'Life drawing practice. Graphite.',
    },
    {
      src: img('concept_art/original/skull_side_sketch_orig.jpg'),
      alt: 'Graphite anatomy study of a human skull, side view',
      caption: 'Anatomy practice. Graphite.',
    },
    {
      src: img('concept_art/original/skull_sketch_orig.jpg'),
      alt: 'Graphite anatomy study of a human skull, front view',
      caption: 'Anatomy practice. Graphite.',
    },
    {
      src: img('concept_art/original/skeleton_orig.png'),
      alt: 'Graphite anatomy study of a human skeleton',
      caption: 'Anatomy practice. Graphite.',
    },
    {
      src: img('concept_art/original/katara_orig.jpg'),
      alt: 'Graphite portrait of Katara from Avatar: The Last Airbender, imagined as an adult',
      caption:
        'My take on what Katara from Avatar: The Last Airbender would look like as an adult. Graphite.',
    },
    {
      src: img('concept_art/original/sorceress_orig.jpg'),
      alt: 'Sorceress character illustration in pen and marker',
      caption: 'Sorceress. Pen and marker.',
    },
    {
      src: img('concept_art/original/tahoe_orig.jpg'),
      alt: 'Cartoon illustration of friends on a Tahoe trip',
      caption: 'A cartoon of my friends and I after our Tahoe trip.',
    },
  ],
};

// Featured images for home carousel
export const homeCarousel: GalleryItem[] = [
  {
    src: img('go_car/go_car_color_orig.jpg'),
    alt: 'Fully textured GoCar tourist vehicle 3D model',
    caption: 'GoCar',
  },
  {
    src: img('bazooka/bazooka_color_orig.jpg'),
    alt: 'Fully textured bazooka 3D model with metallic finish',
    caption: 'Bazooka',
  },
  {
    src: img('fairy/toadstool_fairy_clay_orig.jpg'),
    alt: 'Chantelle toadstool fairy 3D clay render',
    caption: 'Chantelle, the Toadstool Fairy',
  },
  {
    src: img('concept_art/original/zack_orig.jpg'),
    alt: 'Charcoal portrait of Zack from Final Fantasy 7',
    caption: 'Zack',
  },
  {
    src: img('concept_art/original/portrait_sketch_orig.jpg'),
    alt: 'Graphite life-drawing portrait study',
    caption: 'Portrait sketch',
  },
];
