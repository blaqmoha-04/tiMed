import { Footer } from "./Footer";
import { GeometryField } from "./GeometryField";
import { Header } from "./Header";

export function Layout({ children }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <GeometryField layoutIndex={0} />
    </>
  );
}
