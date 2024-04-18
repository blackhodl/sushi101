export interface TakeoutMenu {
  heading: string;
  menu: { [key in Category]: Menu };
}

type Category =
  | "Appetizers"
  | "Noodles"
  | "Bento Box Dinner"
  | "To Go Bento Box"
  | "Party Trays"
  | "Traditional Maki"
  | "Vegetarian Maki"
  | "Kids Meal"
  | "Sushi & Sashimi"
  | "Soup & Salad"
  | "Sushi Pizza"
  | "Donburi Mono"
  | "Fusion Special"
  | "Sushi & Sashimi Course Dinner"
  | "Stir-fry Teriyaki Bowls";

interface Menu {
  title: string;
  description: string;
  menuItems: MenuItem[];
}

interface MenuItem {
  title: string;
  price: number;
  description: string;
}
