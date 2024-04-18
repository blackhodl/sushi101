export interface LunchMenu {
  heading: LunchMenuHeading;
  menu: Menu;
}

interface LunchMenuHeading {
  title: string;
  subtitle: string;
}

interface Menu {
  "Bento Box Specials": MenuCategory;
  "Ramen (Noodle in Soup)": MenuCategory;
  "Stir-fry Teriyaki Bowls": MenuCategory;
  "Sushi and Sashimi Lunch": MenuCategory;
}

interface MenuCategory {
  title: string;
  description: string;
  menuItems: MenuItem[];
}

interface MenuItem {
  title: string;
  price: number;
  description: string;
}
