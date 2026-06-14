import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";

const footerLinks = [
  {
    title: "Company",
    links: ["About Us", "Careers", "Seller Program", "Press"]
  },
  {
    title: "Support",
    links: ["FAQ", "Contact", "Shipping", "Returns"]
  },
  {
    title: "Legal",
    links: ["Terms & Conditions", "Privacy Policy", "Payments", "Security"]
  }
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        <div>
          <h2 className="text-xl font-black text-slate-950">MarketFlow</h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">
            A multi-vendor ecommerce marketplace for curated products, trusted sellers, and efficient operations.
          </p>
          <div className="mt-5 grid gap-2 text-sm text-slate-600">
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-brand-700" aria-hidden="true" />
              Bengaluru, Karnataka, India
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-brand-700" aria-hidden="true" />
              +91 98765 43210
            </p>
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-brand-700" aria-hidden="true" />
              support@marketflow.example
            </p>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-3 lg:col-span-2">
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="font-bold text-slate-950">{group.title}</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {group.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-brand-700">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-slate-200">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <form className="flex w-full max-w-lg flex-col gap-2 sm:flex-row">
            <Input type="email" placeholder="Email address" aria-label="Newsletter email" />
            <Button type="submit">Subscribe</Button>
          </form>
          <div className="flex items-center gap-2 text-slate-500">
            {[Facebook, Instagram, Twitter, Linkedin].map((Icon, index) => (
              <a
                key={index}
                href="#"
                aria-label="Social media"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 hover:border-brand-500 hover:text-brand-700"
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
