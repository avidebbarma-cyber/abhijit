import Link from "next/link";
import ThemeButton from "./ThemeButton";

export default function AppHeader({ brand }) {
  return (
    <header className="top">
      <div className="wrap" style={{ maxWidth: "none" }}>
        <Link className="brand" href="/"><i aria-hidden="true" />{brand}</Link>
        <div className="nav" style={{ display: "flex", position: "static", flexDirection: "row", padding: 0, border: 0, background: "none", alignItems: "center", gap: 10 }}>
          <Link className="link" href="/">View site</Link>
          <ThemeButton />
          <form action="/auth/signout" method="post"><button className="btn ghost sm" type="submit">Log out</button></form>
        </div>
      </div>
    </header>
  );
}
