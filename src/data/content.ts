import { Phone, Mail, MapPin, Instagram, Linkedin, Facebook } from "lucide-react";

export const siteConfig = {
    name: "Kitchen Studio",
    description: "Modern & Earthy Interior Design Studio",
    contact: {
        whatsapp: "+6285866763327", // For whatsapp direct
        email: "hello@studioearth.com",
        phone: "+1 (234) 567-890",
        address: "123 Earth Tone Ave, Design City",
        socials: [
            { name: "Instagram", icon: Instagram, href: "#" },
            { name: "LinkedIn", icon: Linkedin, href: "#" },
            { name: "Facebook", icon: Facebook, href: "#" },
        ]
    },
    navLinks: [
        { label: "Home", href: "/" },
        { label: "About", href: "/#about" },
        { label: "Services", href: "/#services" },
        { label: "Portfolio", href: "/#portfolio" },
        { label: "Contact", href: "/#contact" },
    ]
};

export const homeContent = {
    hero: {
        headingPart1: "Crafting spaces that feel",
        headingTyping: ["like home.", "grounded.", "elegant.", "timeless."],
        subheading: "We design earthy, modern, and soulful interiors tailored to your lifestyle.",
        cta1: "View Portfolio",
        cta2: "Book Consultation",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000&auto=format&fit=crop"
    },
    about: {
        title: "Why Choose Us",
        description: "At Studio Earth, we believe in the harmonious balance between nature and modern living. Our approach focuses on organic materials, natural light, and earthy tones to create spaces that breathe and inspire.",
        features: [
            "Sustainable Materials",
            "Custom Furniture Design",
            "End-to-end Project Management",
            "Personalized Color Palettes"
        ],
        image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1000&auto=format&fit=crop"
    },
    services: [
        {
            id: "s1",
            title: "Residential Design",
            description: "Full-scale interior design for homes, focusing on comfort and earthy aesthetics.",
            icon: "Home"
        },
        {
            id: "s2",
            title: "Commercial Spaces",
            description: "Inviting and productive environments for modern businesses and boutiques.",
            icon: "Building"
        },
        {
            id: "s3",
            title: "Custom Styling",
            description: "Curated decor, art, and furniture selection to elevate your existing space.",
            icon: "Sofa"
        },
        {
            id: "s4",
            title: "Consultation",
            description: "Expert advice on spatial planning, color palettes, and material selection.",
            icon: "MessageSquare"
        }
    ],
    topProjects: [
        { id: "p1", title: "The Sandstone Villa", category: "Residential", image: "https://images.unsplash.com/photo-1600607687959-ce8a6c25118c?q=80&w=1000&auto=format&fit=crop" },
        { id: "p2", title: "Oak & Sage Cafe", category: "Commercial", image: "https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=1000&auto=format&fit=crop" },
        { id: "p3", title: "Terracotta Loft", category: "Residential", image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1000&auto=format&fit=crop" }
    ]
};

export const galleryCategories = ["All", "Residential", "Commercial", "Styling"];

export const portfolioGallery = [
    ...homeContent.topProjects,
    { id: "p4", title: "Minimalist Haven", category: "Residential", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop" },
    { id: "p5", title: "Earthy Boutique", category: "Commercial", image: "https://images.unsplash.com/photo-1581428384210-91a5dbf3d2f9?q=80&w=1000&auto=format&fit=crop" },
    { id: "p6", title: "Wabi-Sabi Studio", category: "Styling", image: "https://images.unsplash.com/photo-1618221381711-42cb25ac9e09?q=80&w=1000&auto=format&fit=crop" },
    { id: "p7", title: "Modern Desert Home", category: "Residential", image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1000&auto=format&fit=crop" },
];
