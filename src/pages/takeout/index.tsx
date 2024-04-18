import type { GetStaticProps, NextPage } from "next";
import menuJson from "@views/menus/takeoutMenu/TakeoutMenu2.json";
import { TakeoutMenuView } from "@views/menus/takeoutMenu/TakeoutMenu.view";
import type { TakeoutMenu } from "@views/menus/takeoutMenu/TakeoutMenu.type";

interface MenuProps {
  takeOutMenu: TakeoutMenu;
}

export const getStaticProps: GetStaticProps<MenuProps> = async (context) => {
  const takeOutMenu: TakeoutMenu = menuJson;

  return {
    props: {
      takeOutMenu,
    },
  };
};

const Menu: NextPage<MenuProps> = (props) => {
  return <TakeoutMenuView takeOutMenu={props.takeOutMenu} />;
};

export default Menu;
