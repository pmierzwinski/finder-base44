import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { CustomScraper } from "@/entities/CustomScraper";
import { Plus, Edit, Trash2, Code, Palette, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";

export default function CustomScraperManager() {
    const [scrapers, setScrapers] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingScraper, setEditingScraper] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        platform_key: '',
        base_url: '',
        search_url_template: '',
        selectors: {
            video_container: '',
            title: '',
            thumbnail: '',
            video_url: '',
            view_count: '',
            duration: '',
            channel_name: '',
            description: ''
        },
        color_scheme: {
            primary: '#4299e1',
            secondary: '#63b3ed',
            background: '#ebf8ff'
        },
        is_active: true
    });

    useEffect(() => {
        loadScrapers();
    }, []);

    const loadScrapers = async () => {
        setIsLoading(true);
        const data = await CustomScraper.list("-created_date");
        setScrapers(data);
        setIsLoading(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);

        try {
            if (editingScraper) {
                await CustomScraper.update(editingScraper.id, formData);
            } else {
                await CustomScraper.create(formData);
            }

            resetForm();
            loadScrapers();
        } catch (error) {
            console.error("Error saving scraper:", error);
        }
        setIsSaving(false);
    };

    const resetForm = () => {
        setFormData({
            name: '',
            platform_key: '',
            base_url: '',
            search_url_template: '',
            selectors: {
                video_container: '',
                title: '',
                thumbnail: '',
                video_url: '',
                view_count: '',
                duration: '',
                channel_name: '',
                description: ''
            },
            color_scheme: {
                primary: '#4299e1',
                secondary: '#63b3ed',
                background: '#ebf8ff'
            },
            is_active: true
        });
        setShowForm(false);
        setEditingScraper(null);
    };

    const handleEdit = (scraper) => {
        setFormData(scraper);
        setEditingScraper(scraper);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (confirm("Are you sure you want to delete this scraper?")) {
            await CustomScraper.delete(id);
            loadScrapers();
        }
    };

    const toggleActive = async (scraper) => {
        await CustomScraper.update(scraper.id, { is_active: !scraper.is_active });
        loadScrapers();
    };

    const updateSelector = (key, value) => {
        setFormData(prev => ({
            ...prev,
            selectors: { ...prev.selectors, [key]: value }
        }));
    };

    const updateColorScheme = (key, value) => {
        setFormData(prev => ({
            ...prev,
            color_scheme: { ...prev.color_scheme, [key]: value }
        }));
    };

    return (
        <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="bg-gradient-to-r from-violet-50 to-purple-50 border-b border-violet-100 p-6">
                <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 flex items-center justify-center shadow-lg">
                            <Code className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-slate-900">Custom Scrapers</h3>
                            <p className="text-slate-600 text-sm">Configure custom video platform scrapers</p>
                        </div>
                    </div>
                    <Button
                        onClick={() => setShowForm(true)}
                        className="bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 shadow-lg"
                    >
                        <Plus className="w-4 h-4 mr-2" />
                        Add Scraper
                    </Button>
                </CardTitle>
            </CardHeader>

            <CardContent className="p-6">
                <AnimatePresence>
                    {showForm && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mb-8"
                        >
                            <Card className="border-2 border-violet-200">
                                <CardHeader className="bg-violet-50">
                                    <CardTitle className="text-lg">
                                        {editingScraper ? 'Edit Scraper' : 'Add New Scraper'}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-6">
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        {/* Basic Information */}
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div>
                                                <Label htmlFor="name">Scraper Name</Label>
                                                <Input
                                                    id="name"
                                                    value={formData.name}
                                                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                                    placeholder="e.g., Vimeo Scraper"
                                                    required
                                                />
                                            </div>
                                            <div>
                                                <Label htmlFor="platform_key">Platform Key</Label>
                                                <Input
                                                    id="platform_key"
                                                    value={formData.platform_key}
                                                    onChange={(e) => setFormData(prev => ({ ...prev, platform_key: e.target.value.toLowerCase() }))}
                                                    placeholder="e.g., vimeo"
                                                    required
                                                />
                                            </div>
                                            <div>
                                                <Label htmlFor="base_url">Base URL</Label>
                                                <Input
                                                    id="base_url"
                                                    value={formData.base_url}
                                                    onChange={(e) => setFormData(prev => ({ ...prev, base_url: e.target.value }))}
                                                    placeholder="https://vimeo.com"
                                                    required
                                                />
                                            </div>
                                            <div>
                                                <Label htmlFor="search_url_template">Search URL Template</Label>
                                                <Input
                                                    id="search_url_template"
                                                    value={formData.search_url_template}
                                                    onChange={(e) => setFormData(prev => ({ ...prev, search_url_template: e.target.value }))}
                                                    placeholder="https://vimeo.com/search?q={query}"
                                                />
                                            </div>
                                        </div>

                                        {/* CSS Selectors */}
                                        <div>
                                            <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                                <Code className="w-5 h-5" />
                                                CSS Selectors
                                            </h4>
                                            <div className="grid md:grid-cols-2 gap-4">
                                                {Object.entries(formData.selectors).map(([key, value]) => (
                                                    <div key={key}>
                                                        <Label htmlFor={`selector_${key}`}>
                                                            {key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                                        </Label>
                                                        <Input
                                                            id={`selector_${key}`}
                                                            value={value}
                                                            onChange={(e) => updateSelector(key, e.target.value)}
                                                            placeholder={`CSS selector for ${key}`}
                                                            className="font-mono text-sm"
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Color Scheme */}
                                        <div>
                                            <h4 className="text-lg font-semibold mb-3 flex items-center gap-2">
                                                <Palette className="w-5 h-5" />
                                                Color Scheme
                                            </h4>
                                            <div className="grid md:grid-cols-3 gap-4">
                                                {Object.entries(formData.color_scheme).map(([key, value]) => (
                                                    <div key={key}>
                                                        <Label htmlFor={`color_${key}`}>
                                                            {key.charAt(0).toUpperCase() + key.slice(1)}
                                                        </Label>
                                                        <div className="flex gap-2">
                                                            <Input
                                                                id={`color_${key}`}
                                                                type="color"
                                                                value={value}
                                                                onChange={(e) => updateColorScheme(key, e.target.value)}
                                                                className="w-16 h-10 p-1 border-2"
                                                            />
                                                            <Input
                                                                value={value}
                                                                onChange={(e) => updateColorScheme(key, e.target.value)}
                                                                className="flex-1"
                                                            />
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Active Switch */}
                                        <div className="flex items-center gap-2">
                                            <Switch
                                                id="is_active"
                                                checked={formData.is_active}
                                                onCheckedChange={(checked) => setFormData(prev => ({ ...prev, is_active: checked }))}
                                            />
                                            <Label htmlFor="is_active">Active</Label>
                                        </div>

                                        <div className="flex gap-3 pt-4">
                                            <Button type="submit" disabled={isSaving}>
                                                {isSaving ? 'Saving...' : (editingScraper ? 'Update' : 'Create')} Scraper
                                            </Button>
                                            <Button type="button" variant="outline" onClick={resetForm}>
                                                Cancel
                                            </Button>
                                        </div>
                                    </form>
                                </CardContent>
                            </Card>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Existing Scrapers List */}
                <div className="space-y-4">
                    <h4 className="text-lg font-semibold">Configured Scrapers</h4>

                    {isLoading ? (
                        <div className="grid gap-4">
                            {Array(3).fill(0).map((_, i) => (
                                <div key={i} className="animate-pulse">
                                    <div className="h-20 bg-gray-200 rounded-lg"></div>
                                </div>
                            ))}
                        </div>
                    ) : scrapers.length === 0 ? (
                        <Alert>
                            <Globe className="h-4 w-4" />
                            <AlertDescription>
                                No custom scrapers configured yet. Add your first scraper to get started.
                            </AlertDescription>
                        </Alert>
                    ) : (
                        <div className="grid gap-4">
                            {scrapers.map((scraper) => (
                                <Card key={scraper.id} className="border border-gray-200">
                                    <CardContent className="p-4">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div
                                                    className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold"
                                                    style={{ background: scraper.color_scheme?.primary || '#4299e1' }}
                                                >
                                                    {scraper.name.charAt(0).toUpperCase()}
                                                </div>
                                                <div>
                                                    <h5 className="font-semibold">{scraper.name}</h5>
                                                    <p className="text-sm text-slate-600">{scraper.base_url}</p>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        <Badge variant={scraper.is_active ? "default" : "secondary"}>
                                                            {scraper.is_active ? "Active" : "Inactive"}
                                                        </Badge>
                                                        <Badge variant="outline">{scraper.platform_key}</Badge>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => toggleActive(scraper)}
                                                >
                                                    <Switch checked={scraper.is_active} />
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => handleEdit(scraper)}
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => handleDelete(scraper.id)}
                                                >
                                                    <Trash2 className="w-4 h-4 text-red-500" />
                                                </Button>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}