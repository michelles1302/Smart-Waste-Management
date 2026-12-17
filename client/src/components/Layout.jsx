import Navbar from "./Navbar";

export default function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main className="page-shell">{children}</main>
      <footer className="footer">CleanCity · Building cleaner neighbourhoods together</footer>
    </>
  );
}
