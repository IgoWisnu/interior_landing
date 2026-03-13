"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/data/content";

export function CtaSection() {
    return (
        <section className="py-24 bg-primary relative overflow-hidden">
            {/* Subtle texture overlay */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--color-primary-foreground)_1px,_transparent_1px)] bg-[length:24px_24px]"></div>

            <div className="container mx-auto px-6 md:px-12 relative z-10 text-center max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <h2 className="text-4xl md:text-6xl font-serif text-primary-foreground mb-6">
                        Ready to transform your space?
                    </h2>
                    <p className="text-lg md:text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
                        Book a free consultation and let's craft an environment that feels grounded, beautiful, and uniquely yours.
                    </p>
                    <a
                        href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/[^0-9]/g, "")}?text=Hi%2C%20I%27d%20like%20to%20book%20a%20free%20consultation`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-10 py-5 bg-background text-foreground font-semibold rounded-full hover:bg-accent transition-colors shadow-lg hover:shadow-xl hover:-translate-y-1"
                    >
                        Claim Free Consultation
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
