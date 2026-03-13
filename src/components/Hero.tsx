"use client";

import { homeContent } from "@/data/content";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export function Hero() {
    const [typingIndex, setTypingIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setTypingIndex((prev) => (prev + 1) % homeContent.hero.headingTyping.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
            {/* Background Image Setup */}
            <div className="absolute inset-0 z-0">
                <Image
                    src={homeContent.hero.image}
                    alt="Beautiful earthy interior design"
                    fill
                    priority
                    className="object-cover"
                />
                {/* Earthy Overlay */}
                <div className="absolute inset-0 bg-background/80 backdrop-blur-[2px]" />
            </div>

            <div className="container mx-auto px-6 md:px-12 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-5xl md:text-7xl font-serif leading-[1.1] mb-6 text-foreground">
                        {homeContent.hero.headingPart1}{" "}
                        <span className="text-primary block h-[1.2em] overflow-hidden mt-2">
                            <motion.span
                                key={typingIndex}
                                initial={{ y: "100%", opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: "-100%", opacity: 0 }}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                                className="block italic"
                            >
                                {homeContent.hero.headingTyping[typingIndex]}
                            </motion.span>
                        </span>
                    </h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-lg md:text-xl text-muted-foreground mb-10 max-w-lg"
                    >
                        {homeContent.hero.subheading}
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="flex flex-wrap gap-4"
                    >
                        <Link
                            href="#portfolio"
                            className="px-8 py-4 bg-primary text-primary-foreground font-medium rounded-full hover:bg-primary/90 transition-all shadow-md hover:shadow-lg hover:-translate-y-1"
                        >
                            {homeContent.hero.cta1}
                        </Link>
                        <Link
                            href="#contact"
                            className="px-8 py-4 bg-transparent border border-primary text-primary font-medium rounded-full hover:bg-primary/5 transition-all"
                        >
                            {homeContent.hero.cta2}
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Decorative side element */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="hidden lg:block relative h-[600px] w-full rounded-[2rem] overflow-hidden shadow-2xl"
                >
                    <Image
                        src={homeContent.hero.image}
                        alt="Interior view"
                        fill
                        className="object-cover"
                    />
                </motion.div>
            </div>
        </section>
    );
}
