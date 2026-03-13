"use client";

import { homeContent } from "@/data/content";
import { motion } from "framer-motion";
import Image from "next/image";

export function About() {
    return (
        <section id="about" className="py-24 bg-muted/30">
            <div className="container mx-auto px-6 md:px-12">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="relative h-[500px] md:h-[650px] rounded-[2rem] overflow-hidden"
                    >
                        <Image
                            src={homeContent.about.image}
                            alt={homeContent.about.title}
                            fill
                            className="object-cover hover:scale-105 transition-transform duration-700"
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h2 className="text-sm uppercase tracking-[0.2em] text-primary mb-4 font-semibold">
                            About Us
                        </h2>
                        <h3 className="text-4xl md:text-5xl font-serif text-foreground mb-8">
                            {homeContent.about.title}
                        </h3>
                        <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                            {homeContent.about.description}
                        </p>

                        <ul className="space-y-4">
                            {homeContent.about.features.map((feature, index) => (
                                <motion.li
                                    key={index}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.4 + index * 0.1 }}
                                    className="flex items-center gap-4 text-foreground font-medium"
                                >
                                    <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                                        ✓
                                    </span>
                                    {feature}
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
