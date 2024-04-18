import { Container, Grid } from "@mui/material";
import { CategoryTitle, MenuHeader, MenuItem } from "../Menus.component";
import { allMenu, MenuProps } from "../Menus.type";
import { Footer } from "@components/layout/Footer/Footer";
import { LunchMenu } from "./LunchMenu.type";

export const LunchMenuView = ({ lunchMenu }: { lunchMenu: LunchMenu }) => {
  return (
    <>
      <MenuHeader menuCategory={allMenu.lunchMenu} />
      <Container>
        <Grid container spacing={8}>
          <Grid item xs={12} md={6}>
            <Column category="Bento Box Specials" menu={lunchMenu} />
            <Column category="Ramen (Noodle in Soup)" menu={lunchMenu} />
            <Column category="Stir-fry Teriyaki Bowls" menu={lunchMenu} />
          </Grid>
          <Grid item xs={12} md={6}>
            <Column category="Sushi and Sashimi Lunch" menu={lunchMenu} />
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
  category: keyof LunchMenu["menu"];
  menu: LunchMenu;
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
