import { LunchMenuView } from "@views/menus/lunchMenu/LunchMenu.view";
import type { GetStaticProps, NextPage } from "next";
// import { catetory, menuItems } from "@views/menus/lunchMenu/LunchMenu.json";
import { menu, heading } from "@views/menus/lunchMenu/LunchMenu2.json";
import type { LunchMenu } from "@views/menus/lunchMenu/LunchMenu.type";

export interface LunchMenuProps {
  lunchMenu: LunchMenu;
}

export const getStaticProps: GetStaticProps<LunchMenuProps> = async (
  context
) => {
  const lunchMenu: LunchMenu = {
    heading,
    menu,
  };

  return {
    props: {
      lunchMenu,
    },
  };
};

const LunchMenu: NextPage<LunchMenuProps> = (props) => {
  return <LunchMenuView lunchMenu={props.lunchMenu} />;
};

export default LunchMenu;
