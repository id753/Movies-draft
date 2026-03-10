import Link from "next/link";
import React from "react";
import css from "./Header.module.css";
import AuthNavigation from "../AuthNavigation/AuthNavigation";

const Header = () => {
  return (
    <header className={css.header}>
      <h2>Draft</h2>
      <nav>
        <ul className={css.list}>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/drafts/filter/all">Drafts</Link>
          </li>

          <AuthNavigation />
        </ul>
      </nav>
    </header>
  );
};

export default Header;
