import type { GetStaticProps, NextPage } from "next";
import { menu, heading } from "@views/menus/DineInMenu/RegularMenu2.json";

import { DineInMenuView } from "@views/menus/DineInMenu/DineInMenu.view";
import type { DineInMenu } from "@views/menus/DineInMenu/DineInMenu.type";

interface DineInMenuProps {
  dineInMenu: DineInMenu;
}

export const getStaticProps: GetStaticProps<DineInMenuProps> = async (
  context
) => {
  const dineInMenu: DineInMenu = {
    menu,
    heading,
  };

  return {
    props: {
      dineInMenu,
    },
  };
};

const Menu: NextPage<DineInMenuProps> = (props) => {
  return <DineInMenuView dineInMenu={props.dineInMenu} />;
};

export default Menu;
