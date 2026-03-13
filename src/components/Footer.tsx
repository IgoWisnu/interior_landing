import Link from "next/link";
import { siteConfig } from "@/data/content";

export function Footer() {
    return (
        <footer className="bg-[#1a1714] text-[#f4eee6] py-16" id="contact">
            <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="md:col-span-2">
                    <h2 className="text-3xl font-serif mb-4 text-[#a38973]">{siteConfig.name}</h2>
                    <p className="text-[#a69e96] max-w-sm mb-8 leading-relaxed">
                        {siteConfig.description}
                    </p>
                    <div className="flex gap-4">
                        {siteConfig.contact.socials.map((social) => {
                            const Icon = social.icon;
                            return (
                                <Link
                                    key={social.name}
                                    href={social.href}
                                    className="w-10 h-10 rounded-full bg-[#2f2822] flex items-center justify-center hover:bg-[#a38973] hover:text-[#1a1714] transition-colors duration-300"
                                    aria-label={social.name}
                                >
                                    <Icon size={20} />
                                </Link>
                            );
                        })}
                    </div>
                </div>

                <div>
                    <h3 className="text-lg font-semibold mb-6 tracking-wide uppercase text-[#d7c9b8]">Explore</h3>
                    <ul className="space-y-4">
                        {siteConfig.navLinks.map((link) => (
                            <li key={link.label}>
                                <Link href={link.href} className="text-[#a69e96] hover:text-[#f4eee6] transition-colors">
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 className="text-lg font-semibold mb-6 tracking-wide uppercase text-[#d7c9b8]">Contact</h3>
                    <ul className="space-y-4 text-[#a69e96]">
                        <li>{siteConfig.contact.address}</li>
                        <li>
                            <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-[#f4eee6] transition-colors">
                                {siteConfig.contact.email}
                            </a>
                        </li>
                        <li>
                            <a href={`tel:${siteConfig.contact.phone}`} className="hover:text-[#f4eee6] transition-colors">
                                {siteConfig.contact.phone}
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="container mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-[#383029] text-center text-sm text-[#a69e96]">
                &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
            </div>
        </footer>
    );
}
