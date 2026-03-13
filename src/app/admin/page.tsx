"use client";

import { useState, useEffect, useRef } from "react";
import { Trash2, Edit2, Plus, X, UploadCloud, Save, Loader2 } from "lucide-react";
import Image from "next/image";

type Project = {
    id?: string;
    title: string;
    category: string;
    image: string;
    featured: boolean;
};

export default function AdminPage() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);

    const [isEditing, setIsEditing] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);

    const [uploading, setUploading] = useState(false);

    const fileInputRef = useRef<HTMLInputElement>(null);

    const fetchProjects = async () => {
        try {
            setLoading(true);
            const res = await fetch("/api/portfolio");
            const data = await res.json();
            setProjects(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    const handleAddNew = () => {
        setEditingProject({ title: "", category: "Residential", image: "", featured: false });
        setIsEditing(true);
    };

    const handleEdit = (project: Project) => {
        setEditingProject({ ...project });
        setIsEditing(true);
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this project?")) return;

        try {
            await fetch(`/api/portfolio?id=${id}`, { method: "DELETE" });
            setProjects(projects.filter(p => p.id !== id));
        } catch (e) {
            console.error(e);
            alert("Failed to delete project");
        }
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingProject) return;

        try {
            const isNew = !editingProject.id;
            const res = await fetch("/api/portfolio", {
                method: isNew ? "POST" : "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(editingProject),
            });

            if (!res.ok) throw new Error("Failed to save");

            await fetchProjects();
            setIsEditing(false);
            setEditingProject(null);
        } catch (e) {
            console.error(e);
            alert("Failed to save project");
        }
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        const formData = new FormData();
        formData.append("file", file);

        try {
            const res = await fetch("/api/upload", {
                method: "POST",
                body: formData,
            });
            const data = await res.json();

            if (res.ok && data.url) {
                setEditingProject(prev => prev ? { ...prev, image: data.url } : null);
            } else {
                throw new Error(data.error || "Failed");
            }
        } catch (error) {
            console.error(error);
            alert("Image upload failed");
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="min-h-screen bg-muted/20 py-12 px-6">
            <div className="max-w-6xl mx-auto">
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
                    <div>
                        <h1 className="text-3xl font-serif text-foreground">Content Management</h1>
                        <p className="text-muted-foreground mt-2">Manage your portfolio gallery</p>
                    </div>
                    <button
                        onClick={handleAddNew}
                        className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors shadow-md"
                    >
                        <Plus size={20} />
                        <span>Add New Project</span>
                    </button>
                </header>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <Loader2 className="animate-spin text-primary" size={40} />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.map((project) => (
                            <div key={project.id} className="glass-card overflow-hidden group">
                                <div className="relative h-48 w-full bg-muted">
                                    {project.image ? (
                                        <Image src={project.image} alt={project.title} fill className="object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-muted-foreground">No Image</div>
                                    )}
                                    {project.featured && (
                                        <div className="absolute top-3 left-3 px-3 py-1 bg-primary text-primary-foreground text-xs font-bold uppercase rounded-full shadow">
                                            Featured
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                        <button
                                            onClick={() => handleEdit(project)}
                                            className="p-3 bg-white/20 hover:bg-white text-white hover:text-foreground rounded-full backdrop-blur-sm transition-all"
                                            title="Edit"
                                        >
                                            <Edit2 size={20} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(project.id!)}
                                            className="p-3 bg-white/20 hover:bg-red-500 text-white rounded-full backdrop-blur-sm transition-all"
                                            title="Delete"
                                        >
                                            <Trash2 size={20} />
                                        </button>
                                    </div>
                                </div>
                                <div className="p-5">
                                    <span className="text-xs uppercase tracking-wider text-primary font-semibold mb-2 block">
                                        {project.category}
                                    </span>
                                    <h3 className="text-xl font-serif text-foreground truncate">{project.title}</h3>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Edit Modal */}
                {isEditing && editingProject && (
                    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
                        <div className="bg-card w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                            <div className="px-6 py-4 flex items-center justify-between border-b border-border">
                                <h2 className="text-xl font-serif text-foreground">
                                    {editingProject.id ? "Edit Project" : "Add New Project"}
                                </h2>
                                <button
                                    onClick={() => setIsEditing(false)}
                                    className="p-2 text-muted-foreground hover:text-foreground transition-colors hover:bg-muted rounded-full"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="p-6 overflow-y-auto w-full custom-scrollbar">
                                <form id="project-form" onSubmit={handleSave} className="space-y-6">

                                    {/* Image Upload Area */}
                                    <div>
                                        <label className="block text-sm font-medium text-foreground mb-2">Project Image</label>
                                        <div
                                            className="relative border-2 border-dashed border-border rounded-xl p-6 flex flex-col justify-center items-center text-center cursor-pointer hover:bg-muted/50 transition-colors h-64 overflow-hidden"
                                            onClick={() => fileInputRef.current?.click()}
                                        >
                                            {editingProject.image ? (
                                                <>
                                                    <Image src={editingProject.image} alt="Preview" fill className="object-cover opacity-60" />
                                                    <div className="absolute inset-0 flex items-center justify-center flex-col z-10">
                                                        <div className="bg-background/80 backdrop-blur-sm p-3 rounded-full mb-2">
                                                            {uploading ? <Loader2 className="animate-spin text-primary" size={24} /> : <Edit2 className="text-foreground" size={24} />}
                                                        </div>
                                                        <span className="text-foreground font-medium bg-background/80 px-4 py-1 rounded-full">Change Image</span>
                                                    </div>
                                                </>
                                            ) : (
                                                <div className="flex flex-col items-center justify-center text-muted-foreground">
                                                    {uploading ? (
                                                        <Loader2 className="animate-spin mb-4" size={40} />
                                                    ) : (
                                                        <UploadCloud className="mb-4 text-primary opacity-50" size={48} />
                                                    )}
                                                    <p className="font-medium text-foreground">Click to upload image</p>
                                                    <p className="text-sm mt-1">JPEG, PNG, WebP (Max 5MB)</p>
                                                </div>
                                            )}
                                            <input
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                ref={fileInputRef}
                                                onChange={handleFileUpload}
                                                disabled={uploading}
                                            />
                                        </div>
                                        {/* Optional URL input fallback */}
                                        <div className="mt-3">
                                            <label className="text-xs text-muted-foreground mb-1 block">Or provide an image URL directly:</label>
                                            <input
                                                type="url"
                                                value={editingProject.image}
                                                onChange={(e) => setEditingProject({ ...editingProject, image: e.target.value })}
                                                placeholder="https://example.com/image.jpg"
                                                className="w-full px-4 py-2 bg-transparent border border-border rounded-lg text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-2">Project Title</label>
                                            <input
                                                type="text"
                                                required
                                                value={editingProject.title}
                                                onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                                                className="w-full px-4 py-3 bg-transparent border border-border rounded-lg text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                                                placeholder="e.g. Modern Sandstone Villa"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-2">Category</label>
                                            <input
                                                type="text"
                                                required
                                                value={editingProject.category}
                                                onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })}
                                                className="w-full px-4 py-3 bg-transparent border border-border rounded-lg text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                                                placeholder="e.g. Residential, Commercial, Styling"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3 pt-2">
                                        <div className="relative flex items-start">
                                            <div className="flex h-6 items-center">
                                                <input
                                                    id="featured"
                                                    type="checkbox"
                                                    checked={editingProject.featured}
                                                    onChange={(e) => setEditingProject({ ...editingProject, featured: e.target.checked })}
                                                    className="h-5 w-5 rounded border-border text-primary focus:ring-primary"
                                                />
                                            </div>
                                            <div className="ml-3 text-sm leading-6">
                                                <label htmlFor="featured" className="font-medium text-foreground cursor-pointer">
                                                    Featured Project
                                                </label>
                                                <p className="text-muted-foreground">This project will be shown on the home page top projects section.</p>
                                            </div>
                                        </div>
                                    </div>

                                </form>
                            </div>

                            <div className="px-6 py-4 bg-muted/30 border-t border-border flex justify-end gap-4 mt-auto">
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(false)}
                                    className="px-6 py-2.5 text-foreground font-medium hover:bg-muted rounded-full transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    form="project-form"
                                    disabled={uploading || !editingProject.title || !editingProject.image || !editingProject.category}
                                    className="flex items-center gap-2 px-6 py-2.5 bg-primary text-primary-foreground font-medium rounded-full hover:bg-primary/90 transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <Save size={18} />
                                    <span>Save Project</span>
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
