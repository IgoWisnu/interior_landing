"use client";

import { homeContent } from "@/data/content";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";

export function Services() {
    return (
        <section id="services" className="py-24 relative overflow-hidden bg-muted/20">
            {/* Decorative background element */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/3" />

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-2xl mx-auto mb-16"
                >
                    <h2 className="text-sm uppercase tracking-[0.2em] text-primary mb-4 font-semibold">
                        Our Expertise
                    </h2>
                    <h3 className="text-4xl md:text-5xl font-serif text-foreground">
                        Services We Offer
                    </h3>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {homeContent.services.map((service, index) => {
                        // @ts-ignore
                        const IconComponent = Icons[service.icon] as React.ElementType;

                        return (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="glass-card p-8 group hover:-translate-y-2 transition-transform duration-500 hover:shadow-xl hover:shadow-primary/5"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-500">
                                    {IconComponent && <IconComponent size={28} strokeWidth={1.5} />}
                                </div>
                                <h4 className="text-2xl font-serif text-foreground mb-4">
                                    {service.title}
                                </h4>
                                <p className="text-muted-foreground leading-relaxed">
                                    {service.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
