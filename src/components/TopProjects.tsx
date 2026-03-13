"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export function TopProjects({ projects }: { projects: any[] }) {
    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-6 md:px-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-sm uppercase tracking-[0.2em] text-primary mb-4 font-semibold">
                            Featured Work
                        </h2>
                        <h3 className="text-4xl md:text-5xl font-serif text-foreground">
                            Top Projects
                        </h3>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <Link
                            href="/#portfolio"
                            className="group inline-flex items-center gap-2 text-primary font-medium border-b border-primary pb-1 hover:text-foreground hover:border-foreground transition-colors"
                        >
                            View All Projects
                            <span className="group-hover:translate-x-1 transition-transform">
                                →
                            </span>
                        </Link>
                    </motion.div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                            className="group cursor-pointer"
                        >
                            <div className="relative h-[450px] w-full rounded-2xl overflow-hidden mb-6">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
                                <div className="absolute top-4 left-4">
                                    <span className="bg-background/90 backdrop-blur-sm px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wider text-foreground">
                                        {project.category}
                                    </span>
                                </div>
                            </div>
                            <h4 className="text-2xl font-serif text-foreground group-hover:text-primary transition-colors">
                                {project.title}
                            </h4>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
