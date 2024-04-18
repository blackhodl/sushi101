export interface DineInMenu {
  heading: Heading;
  menu: { [key in Category]: MenuValue };
}

type Category =
  | "Appetizers"
  | "Soup & Salad"
  | "Sushi & Sashimi"
  | "Sushi Pizza"
  | "Traditional Maki"
  | "Vegetarian Maki"
  | "Kids Meal"
  | "Fusion Special"
  | "Sushi & Sashimi Course Dinner"
  | "Kaiseki"
  | "Bento Box Dinner"
  | "Noodles";

interface Heading {
  title: string;
  subtitle: string;
}

interface MenuValue {
  title: string;
  description: string;
  menuItems: MenuItem[];
}

interface MenuItem {
  title: string;
  price: number | null;
  description: string;
}
