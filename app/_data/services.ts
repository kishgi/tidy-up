export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  category: "residential" | "specialized" | "commercial" | "project";
  categoryLabel: string;
  image: string;
  imageAlt: string;
}

export interface ServiceCategory {
  id: "residential" | "specialized" | "commercial" | "project";
  title: string;
  description: string;
  services: ServiceItem[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "residential",
    title: "Residential Cleaning",
    description: "Tailored home cleaning services for everyday maintenance and thorough resets.",
    services: [
      {
        id: "regular-home-cleaning",
        title: "Regular Home Cleaning",
        description: "Routine cleaning to keep your home fresh, comfortable and maintained.",
        category: "residential",
        categoryLabel: "Residential Cleaning",
        image: "/images/service-basic.png",
        imageAlt: "Clean modern home interior after regular home cleaning",
      },
      {
        id: "deep-home-cleaning",
        title: "Deep Home Cleaning",
        description: "Detailed cleaning for spaces that need more than everyday maintenance.",
        category: "residential",
        categoryLabel: "Residential Cleaning",
        image: "/images/service-deep.png",
        imageAlt: "Deep cleaned bathroom with spotless fixtures and tiles",
      },
      {
        id: "full-home-cleaning",
        title: "Full Home Cleaning",
        description: "A complete top-to-bottom cleaning service covering the major areas of your home.",
        category: "residential",
        categoryLabel: "Residential Cleaning",
        image: "/images/service-full.png",
        imageAlt: "Full home clean open plan living space",
      },
      {
        id: "move-in-cleaning",
        title: "Move-In Cleaning",
        description: "Prepare your new home before moving in for a fresh, welcoming start.",
        category: "residential",
        categoryLabel: "Residential Cleaning",
        image: "/images/service-movein.png",
        imageAlt: "Clean empty apartment interior ready for move-in",
      },
      {
        id: "move-out-cleaning",
        title: "Move-Out Cleaning",
        description: "Leave your previous property clean and ready for its next occupants.",
        category: "residential",
        categoryLabel: "Residential Cleaning",
        image: "/images/service-movein.png",
        imageAlt: "Spotless property ready for handover after move-out clean",
      },
      {
        id: "apartment-cleaning",
        title: "Apartment Cleaning",
        description: "Professional cleaning for apartments and residential complexes.",
        category: "residential",
        categoryLabel: "Residential Cleaning",
        image: "/images/hero.png",
        imageAlt: "Modern apartment living room cleaned to high standards",
      },
    ],
  },
  {
    id: "specialized",
    title: "Specialized Cleaning",
    description: "Focused cleaning solutions for specific surfaces, fixtures, and appliances.",
    services: [
      {
        id: "sofa-cleaning",
        title: "Sofa Cleaning",
        description: "Deep cleaning for sofas and upholstered furniture to remove dust and spots.",
        category: "specialized",
        categoryLabel: "Specialized Cleaning",
        image: "/images/hero.png",
        imageAlt: "Clean fabric sofa in modern living room",
      },
      {
        id: "mattress-cleaning",
        title: "Mattress Cleaning",
        description: "Detailed cleaning and dust removal for mattresses and sleeping surfaces.",
        category: "specialized",
        categoryLabel: "Specialized Cleaning",
        image: "/images/hero.png",
        imageAlt: "Freshly cleaned bedroom mattress and bed",
      },
      {
        id: "carpet-rug-cleaning",
        title: "Carpet & Rug Cleaning",
        description: "Cleaning and refreshing carpets, rugs and fabric floor coverings.",
        category: "specialized",
        categoryLabel: "Specialized Cleaning",
        image: "/images/hero.png",
        imageAlt: "Clean carpet in well-maintained living area",
      },
      {
        id: "curtain-cleaning",
        title: "Curtain Cleaning",
        description: "Cleaning solutions for window curtains, drapes and fabric coverings.",
        category: "specialized",
        categoryLabel: "Specialized Cleaning",
        image: "/images/hero.png",
        imageAlt: "Clean window curtains hanging elegantly",
      },
      {
        id: "window-cleaning",
        title: "Window Cleaning",
        description: "Interior and exterior window glass cleaning where safely accessible.",
        category: "specialized",
        categoryLabel: "Specialized Cleaning",
        image: "/images/service-movein.png",
        imageAlt: "Sparkling clean glass windows looking outside",
      },
      {
        id: "floor-cleaning",
        title: "Floor Cleaning",
        description: "Deep cleaning for different residential and commercial floor surfaces.",
        category: "specialized",
        categoryLabel: "Specialized Cleaning",
        image: "/images/service-full.png",
        imageAlt: "Gleaming polished wooden and tile floor surfaces",
      },
      {
        id: "kitchen-deep-cleaning",
        title: "Kitchen Deep Cleaning",
        description: "Detailed cleaning of kitchen surfaces, cabinets, appliances and hard-to-reach areas.",
        category: "specialized",
        categoryLabel: "Specialized Cleaning",
        image: "/images/service-basic.png",
        imageAlt: "Clean kitchen countertops and appliances",
      },
      {
        id: "bathroom-deep-cleaning",
        title: "Bathroom Deep Cleaning",
        description: "Detailed cleaning of bathrooms, tiles, fixtures and sanitary areas.",
        category: "specialized",
        categoryLabel: "Specialized Cleaning",
        image: "/images/service-deep.png",
        imageAlt: "Immaculate bathroom suite deep cleaned",
      },
      {
        id: "ac-cleaning",
        title: "AC Cleaning",
        description: "Air-conditioner cleaning and filter maintenance to improve airflow and cleanliness.",
        category: "specialized",
        categoryLabel: "Specialized Cleaning",
        image: "/images/hero.png",
        imageAlt: "Clean air conditioning unit in residential space",
      },
    ],
  },
  {
    id: "commercial",
    title: "Commercial Cleaning",
    description: "Reliable cleaning solutions for businesses, workplaces, and commercial properties.",
    services: [
      {
        id: "office-cleaning",
        title: "Office Cleaning",
        description: "Regular and one-time cleaning for offices, desks, and workplaces.",
        category: "commercial",
        categoryLabel: "Commercial Cleaning",
        image: "/images/service-full.png",
        imageAlt: "Clean and organized modern office environment",
      },
      {
        id: "shop-retail-cleaning",
        title: "Shop & Retail Cleaning",
        description: "Cleaning services for retail spaces, showrooms, and commercial premises.",
        category: "commercial",
        categoryLabel: "Commercial Cleaning",
        image: "/images/service-full.png",
        imageAlt: "Clean retail showroom floor space",
      },
      {
        id: "restaurant-cafe-cleaning",
        title: "Restaurant & Café Cleaning",
        description: "Detailed cleaning for food-service environments and dining areas.",
        category: "commercial",
        categoryLabel: "Commercial Cleaning",
        image: "/images/service-basic.png",
        imageAlt: "Clean restaurant dining and food prep area",
      },
      {
        id: "airbnb-rental-cleaning",
        title: "Airbnb & Short-Term Rental",
        description: "Cleaning, restocking check, and resetting properties between guest stays.",
        category: "commercial",
        categoryLabel: "Commercial Cleaning",
        image: "/images/hero.png",
        imageAlt: "Pristine short-term rental property prepared for guests",
      },
      {
        id: "hotel-guesthouse-cleaning",
        title: "Hotel & Guesthouse Cleaning",
        description: "Professional cleaning support for boutique hotels and hospitality properties.",
        category: "commercial",
        categoryLabel: "Commercial Cleaning",
        image: "/images/service-movein.png",
        imageAlt: "Clean guest suite in boutique Sri Lankan hotel",
      },
      {
        id: "gym-deep-cleaning",
        title: "Gym Deep Cleaning",
        description: "Thorough sanitization and deep cleaning for gyms, fitness studios, equipment, mats and locker rooms.",
        category: "commercial",
        categoryLabel: "Commercial Cleaning",
        image: "/images/service-deep.png",
        imageAlt: "Clean and sanitized gym floor and fitness equipment",
      },
    ],
  },
  {
    id: "project",
    title: "Specialized / Project Cleaning",
    description: "Tailored cleaning for post-construction, events, and large vacant spaces.",
    services: [
      {
        id: "post-construction-cleaning",
        title: "Post-Construction Cleaning",
        description: "Remove construction dust, fine debris and residue after renovation or building work.",
        category: "project",
        categoryLabel: "Project Cleaning",
        image: "/images/service-movein.png",
        imageAlt: "Freshly renovated building after post-construction cleaning",
      },
      {
        id: "event-cleaning",
        title: "Event Cleaning",
        description: "Pre-event preparation and post-event cleanup support for venues and private events.",
        category: "project",
        categoryLabel: "Project Cleaning",
        image: "/images/service-full.png",
        imageAlt: "Clean event venue ready for guests",
      },
      {
        id: "empty-property-cleaning",
        title: "Empty Property Cleaning",
        description: "Thorough cleaning for vacant houses, apartments and commercial properties.",
        category: "project",
        categoryLabel: "Project Cleaning",
        image: "/images/service-movein.png",
        imageAlt: "Vacant residential property cleaned top to bottom",
      },
      {
        id: "large-scale-deep-cleaning",
        title: "Large-Scale Deep Cleaning",
        description: "Customized cleaning operations for larger multi-story properties and facilities.",
        category: "project",
        categoryLabel: "Project Cleaning",
        image: "/images/service-full.png",
        imageAlt: "Large multi-room property cleaned by professional team",
      },
    ],
  },
];

export const allServices: ServiceItem[] = serviceCategories.flatMap(
  (cat) => cat.services
);

export interface DiscoveryMapping {
  prompt: string;
  targetServiceId: string;
  targetServiceName: string;
  category: string;
}

export const discoveryMappings: DiscoveryMapping[] = [
  {
    prompt: "I need my whole house cleaned",
    targetServiceId: "full-home-cleaning",
    targetServiceName: "Full Home Cleaning",
    category: "Residential",
  },
  {
    prompt: "I just moved into a new apartment",
    targetServiceId: "move-in-cleaning",
    targetServiceName: "Move-In Cleaning",
    category: "Residential",
  },
  {
    prompt: "My sofa needs a deep clean",
    targetServiceId: "sofa-cleaning",
    targetServiceName: "Sofa Cleaning",
    category: "Specialized",
  },
  {
    prompt: "I need my office cleaned",
    targetServiceId: "office-cleaning",
    targetServiceName: "Office Cleaning",
    category: "Commercial",
  },
  {
    prompt: "I need the house cleaned after renovation",
    targetServiceId: "post-construction-cleaning",
    targetServiceName: "Post-Construction Cleaning",
    category: "Project Cleaning",
  },
];

