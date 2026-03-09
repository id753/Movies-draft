import Link from "next/link";
import React from "react";
import css from "./Header.module.css";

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
          <li>
            <Link href="/profile">Profile</Link>
          </li>
          <li>
            <Link href="/about">About</Link>
          </li>
          <li>
            <Link href="/sign-in">Login</Link>
          </li>
          <li>
            <Link href="/sign-up">Register</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
