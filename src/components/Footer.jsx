export default function Footer({ name }) {
  return (
    <footer>
      © {new Date().getFullYear()} {name} · built with a lot of coffee
    </footer>
  );
}
