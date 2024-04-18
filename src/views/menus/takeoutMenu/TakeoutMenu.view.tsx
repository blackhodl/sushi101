import { Container, Grid } from "@mui/material";
import { CategoryTitle, MenuHeader, MenuItem } from "../Menus.component";
import { allMenu } from "../Menus.type";
import { Footer } from "@components/layout/Footer/Footer";
import { TakeoutMenu } from "./TakeoutMenu.type";

export const TakeoutMenuView = ({
  takeOutMenu,
}: {
  takeOutMenu: TakeoutMenu;
}) => {
  return (
    <>
      <MenuHeader menuCategory={allMenu.takeoutMenu} />
      <Container>
        <Grid container spacing={8}>
          <Grid item xs={12} md={6}>
            <Column category="Appetizers" menu={takeOutMenu} />
            <Column category="Noodles" menu={takeOutMenu} />
            <Column category="Bento Box Dinner" menu={takeOutMenu} />
            <Column category="To Go Bento Box" menu={takeOutMenu} />
            <Column category="Party Trays" menu={takeOutMenu} />
            <Column category="Fusion Special" menu={takeOutMenu} />
          </Grid>
          <Grid item xs={12} md={6}>
            <Column category="Traditional Maki" menu={takeOutMenu} />
            <Column category="Vegetarian Maki" menu={takeOutMenu} />
            <Column category="Kids Meal" menu={takeOutMenu} />
            <Column category="Sushi & Sashimi" menu={takeOutMenu} />
            <Column category="Soup & Salad" menu={takeOutMenu} />
            <Column category="Sushi Pizza" menu={takeOutMenu} />
            <Column category="Donburi Mono" menu={takeOutMenu} />
            <Column
              category="Sushi & Sashimi Course Dinner"
              menu={takeOutMenu}
            />
            <Column category="Stir-fry Teriyaki Bowls" menu={takeOutMenu} />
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
  category: keyof TakeoutMenu["menu"];
  menu: TakeoutMenu;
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
