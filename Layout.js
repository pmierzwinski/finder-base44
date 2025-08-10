import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Home, Settings, Activity, Video } from "lucide-react";
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarHeader,
    SidebarFooter,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar";

const navigationItems = [
    {
        title: "Dashboard",
        url: createPageUrl("Dashboard"),
        icon: Home,
    },
    {
        title: "Admin Panel",
        url: createPageUrl("Admin"),
        icon: Settings,
    },
    {
        title: "Scraper Logs",
        url: createPageUrl("Logs"),
        icon: Activity,
    },
];

export default function Layout({ children, currentPageName }) {
    const location = useLocation();

    return (
        <SidebarProvider>
            <div className="min-h-screen flex w-full bg-gradient-to-br from-slate-50 to-gray-100">
                <style>
                    {`
            :root {
              --primary: 26 32 44;
              --primary-foreground: 248 250 252;
              --secondary: 100 116 139;
              --secondary-foreground: 15 23 42;
              --accent: 66 153 225;
              --accent-foreground: 255 255 255;
            }
            
            .gradient-border {
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              padding: 1px;
              border-radius: 12px;
            }
            
            .gradient-border-inner {
              background: white;
              border-radius: 11px;
              width: 100%;
              height: 100%;
            }
          `}
                </style>

                <Sidebar className="border-r border-gray-200/60 backdrop-blur-sm">
                    <SidebarHeader className="border-b border-gray-200/60 p-6">
                        <div className="flex items-center gap-3">
                            <div className="gradient-border">
                                <div className="gradient-border-inner p-2 flex items-center justify-center">
                                    <Video className="w-6 h-6 text-blue-600" />
                                </div>
                            </div>
                            <div>
                                <h2 className="font-bold text-xl text-slate-900">VideoHub</h2>
                                <p className="text-sm text-slate-500">Top Video Aggregator</p>
                            </div>
                        </div>
                    </SidebarHeader>

                    <SidebarContent className="p-4">
                        <SidebarGroup>
                            <SidebarGroupLabel className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 py-3">
                                Navigation
                            </SidebarGroupLabel>
                            <SidebarGroupContent>
                                <SidebarMenu>
                                    {navigationItems.map((item) => (
                                        <SidebarMenuItem key={item.title}>
                                            <SidebarMenuButton
                                                asChild
                                                className={`hover:bg-blue-50/80 hover:text-blue-700 transition-all duration-300 rounded-xl mb-2 ${
                                                    location.pathname === item.url
                                                        ? 'bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 shadow-sm border border-blue-100/50'
                                                        : 'hover:shadow-sm'
                                                }`}
                                            >
                                                <Link to={item.url} className="flex items-center gap-4 px-4 py-3">
                                                    <item.icon className="w-5 h-5" />
                                                    <span className="font-medium">{item.title}</span>
                                                </Link>
                                            </SidebarMenuButton>
                                        </SidebarMenuItem>
                                    ))}
                                </SidebarMenu>
                            </SidebarGroupContent>
                        </SidebarGroup>
                    </SidebarContent>

                    <SidebarFooter className="border-t border-gray-200/60 p-6">
                        <div className="text-center">
                            <p className="text-sm text-slate-500">Built with VideoHub</p>
                            <p className="text-xs text-slate-400 mt-1">Version 1.0.0</p>
                        </div>
                    </SidebarFooter>
                </Sidebar>

                <main className="flex-1 flex flex-col">
                    <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200/60 px-8 py-6 md:hidden">
                        <div className="flex items-center gap-4">
                            <SidebarTrigger className="hover:bg-gray-100 p-2 rounded-xl transition-colors duration-200" />
                            <h1 className="text-2xl font-bold text-slate-900">VideoHub</h1>
                        </div>
                    </header>

                    <div className="flex-1 overflow-auto">
                        {children}
                    </div>
                </main>
            </div>
        </SidebarProvider>
    );
}