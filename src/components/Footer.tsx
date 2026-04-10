import logo from "@/assets/logo.png";

const Footer = () => (
  <footer className="border-t border-border py-12">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <img src={logo} alt="SnapCut AI" className="h-6 opacity-70" />
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} SnapCut AI. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
