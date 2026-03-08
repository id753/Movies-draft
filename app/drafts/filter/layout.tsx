import css from "./filter.module.css";

type DraftLayoutProps = {
  children: React.ReactNode;
  sidebar: React.ReactNode;
};

const DraftLayout = ({ children, sidebar }: DraftLayoutProps) => {
  return (
    <section className={css.filterSection}>
      <aside> {sidebar}</aside>
      <div> {children}</div>
    </section>
  );
};

export default DraftLayout;
