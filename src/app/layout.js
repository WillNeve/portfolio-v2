import V3Notice from "./components/V3Notice/V3Notice";

export const metadata = {
  title: "William Neve",
  description: "William Neve Portfolio Site 2022/2023",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <script
        defer
        data-website-id="680799d1ca71a8df61d902a7"
        data-domain="wneve.dev"
        src="https://datafa.st/js/script.js"
      ></script>
      <body>
        {children}
        <V3Notice />
      </body>
    </html>
  );
}
