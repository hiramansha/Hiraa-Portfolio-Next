import "./globals.css";
import SiteEffects from "../components/SiteEffects";
import ContactFormHandler from "../components/ContactFormHandler";
import Navbar from "../components/Navbar";
import ProjectsEnricher from "../components/ProjectsEnricher";
import Footer from "../components/Footer";


export const metadata = {
  title: "Hira Mansha | Full-Stack Web Developer",
  description: "Personal portfolio of Hira Mansha — Full-Stack Web Developer.",
  metadataBase: new URL("https://hiraa-portfolio-next-ochre.vercel.app"),
  openGraph: {
    title: "Hira Mansha | Full-Stack Web Developer",
    description: "Projects, skills and contact details of Hira Mansha.",
    url: "/",
    type: "website",
    images: ["/profile.jpg"],
  },
  twitter: { card: "summary_large_image", images: ["/profile.jpg"] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" className="dark-theme" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Fira+Code:wght@400;500&display=swap" rel="stylesheet" />
      <script dangerouslySetInnerHTML={{ __html: `(function(){try{var s=localStorage.getItem("portfolioTheme");var d=(s!=="light");document.documentElement.classList.toggle("dark-theme",d);if(document.body){document.body.classList.toggle("light-mode",d);}else{document.addEventListener("DOMContentLoaded",function(){document.body.classList.toggle("light-mode",d);});}}catch(e){}})();` }} /></head>
      <body>
        <Navbar />
        <SiteEffects />
        <ProjectsEnricher />
        <ContactFormHandler />
        <main>{children}</main>
        <Footer />
              
      </body>
    </html>
  );
}
