import heroWalnutInterior from '../assets/images/hero_walnut_interior_1796648871412.jpg';
import kitchenWalnutCabinets from '../assets/images/kitchen_walnut_cabinets_1796648871722.jpg';
import wardrobeWalkinAlmari from '../assets/images/wardrobe_walkin_almari_1796648872761.jpg';
import woodenMainDoor from '../assets/images/wooden_main_door_1796648873007.jpg';
import customFurnitureDining from '../assets/images/custom_furniture_dining_1796648872391.jpg';
import ceilingWallPanels from '../assets/images/ceiling_wall_panels_1796648873222.jpg';

export type MediaKey =
  | 'hero'
  | 'kitchens'
  | 'wardrobes'
  | 'doors'
  | 'furniture'
  | 'ceilings';

export interface MediaAsset {
  src: string;
  alt: string;
  caption: string;
  sampleLabel: string;
}

export const MEDIA: Record<MediaKey, MediaAsset> = {
  hero: {
    src: heroWalnutInterior,
    alt: 'Custom dark walnut cabinetry, fluted wall paneling, and warm stone interior design concept by Prime Woodworks',
    caption: 'Complete living & kitchen woodwork concept in walnut, limewash, and brushed brass.',
    sampleLabel: 'Illustrative Interior Concept',
  },
  kitchens: {
    src: kitchenWalnutCabinets,
    alt: 'Custom handleless walnut and matte cream modular kitchen cabinets with waterfall marble island',
    caption: 'Two-tone walnut and cream matte kitchen cabinetry with integrated warm task lighting.',
    sampleLabel: 'Illustrative Kitchen Sample',
  },
  wardrobes: {
    src: wardrobeWalkinAlmari,
    alt: 'Floor-to-ceiling custom walnut wardrobe and walk-in almari with tinted glass doors and illuminated shelving',
    caption: 'Full-height bedroom wardrobe and dressing almari with bronze glass and drawer organizers.',
    sampleLabel: 'Illustrative Wardrobe Sample',
  },
  doors: {
    src: woodenMainDoor,
    alt: 'Solid seasoned walnut and teak main entrance door with vertical fluting and slim brass inlay',
    caption: 'Architectural fluted solid wood entrance door with brushed brass pull hardware.',
    sampleLabel: 'Illustrative Door Sample',
  },
  furniture: {
    src: customFurnitureDining,
    alt: 'Handcrafted solid walnut dining table with sculpted timber base and upholstered linen chairs',
    caption: 'Bespoke solid walnut dining suite built with kiln-dried timber and matte oil polish.',
    sampleLabel: 'Illustrative Furniture Sample',
  },
  ceilings: {
    src: ceilingWallPanels,
    alt: 'Coffered walnut wooden ceiling with warm recessed cove lighting and fluted timber wall panels',
    caption: 'Coffered wood ceiling and vertical wall paneling with warm concealed LED coves.',
    sampleLabel: 'Illustrative Ceiling & Panel Sample',
  },
};
