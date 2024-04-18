import { Container, Grid } from "@mui/material";
import { CategoryTitle, MenuHeader, MenuItem } from "../Menus.component";
import { allMenu } from "../Menus.type";
import { Footer } from "@components/layout/Footer/Footer";
import { DineInMenu } from "./DineInMenu.type";

export const DineInMenuView = ({ dineInMenu }: { dineInMenu: DineInMenu }) => {
  return (
    <>
      <MenuHeader menuCategory={allMenu.dineInMenu} />
      <Container>
        <Grid container spacing={8}>
          <Grid item xs={12} md={6}>
            <Column category="Appetizers" menu={dineInMenu} />
            <Column category="Soup & Salad" menu={dineInMenu} />
            <Column category="Sushi & Sashimi" menu={dineInMenu} />
            <Column category="Sushi Pizza" menu={dineInMenu} />
            <Column category="Bento Box Dinner" menu={dineInMenu} />
            <Column category="Noodles" menu={dineInMenu} />
          </Grid>
          <Grid item xs={12} md={6}>
            <Column category="Traditional Maki" menu={dineInMenu} />
            <Column category="Vegetarian Maki" menu={dineInMenu} />
            <Column category="Kids Meal" menu={dineInMenu} />
            <Column category="Fusion Special" menu={dineInMenu} />
            <Column
              category="Sushi & Sashimi Course Dinner"
              menu={dineInMenu}
            />
            <Column category="Kaiseki" menu={dineInMenu} />
          </Grid>
        </Grid>
      </Container>
      <Footer />
    </>
  );
};

const Column = ({
  category,
  menu,
}: {
  category: keyof DineInMenu["menu"];
  menu: DineInMenu;
}) => {
  const { menuItems, description, title } = menu.menu[category];

  return (
    <Grid container direction="column" pb={2}>
      <CategoryTitle category={title} descriptions={description} />
      {menuItems.map((item) => {
        return (
          <MenuItem
            key={item.title}
            title={item.title}
            price={item.price}
            description={item.description}
          />
        );
      })}
    </Grid>
  );
};
