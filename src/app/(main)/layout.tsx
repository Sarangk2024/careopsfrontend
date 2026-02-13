"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { DashboardRefreshProvider } from "@/context/DashboardRefreshContext";
import { WorkspaceProvider, useWorkspace } from "@/context/WorkspaceContext";
import { getMyWorkspace } from "@/services/workspace";

function MainLayoutContent({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const { workspaceSlug, setWorkspaceSlug } = useWorkspace();
    const [loading, setLoading] = useState(true);

    const logout = () => {
        localStorage.removeItem("access_token");
        localStorage.removeItem("workspace_slug");
        router.push("/auth/login");
    };

    useEffect(() => {
        const token = localStorage.getItem("access_token");
        if (!token) {
            router.push("/auth/login");
            return;
        }

        const fetchWorkspace = async () => {
            const storedSlug = localStorage.getItem("workspace_slug");
            if (storedSlug) {
                setWorkspaceSlug(storedSlug);
                setLoading(false);
            } else {
                try {
                    const workspace = await getMyWorkspace();
                    localStorage.setItem("workspace_slug", workspace.business_name);
                    setWorkspaceSlug(workspace.business_name);
                    setLoading(false);
                } catch (error) {
                    console.error("Failed to fetch workspace, redirecting to create.", error);
                    router.push("/workspace/create");
                }
            }
        };

        fetchWorkspace();
    }, [router, setWorkspaceSlug]);

    if (loading) {
        return <div className="flex items-center justify-center h-screen">Loading workspace...</div>;
    }

    return (
        <div className="flex h-screen bg-gray-100">
            <div className="flex flex-col w-64 bg-gray-800">
                <div className="flex items-center justify-center h-16 text-white bg-gray-900">
                    <span className="font-bold">CareOps</span>
                </div>
                <nav className="flex-grow">
                    <Link href={`/${workspaceSlug}/dashboard`} className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white">Dashboard</Link>
                    <Link href={`/${workspaceSlug}/contacts`} className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white">Contacts</Link>
                    <Link href={`/${workspaceSlug}/booking-types`} className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white">Booking Types</Link>
                    <Link href={`/${workspaceSlug}/bookings`} className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white">All Bookings</Link>
                    <Link href={`/${workspaceSlug}/bookings/create`} className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white">Create Booking</Link>
                    <Link href={`/${workspaceSlug}/forms`} className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white">Forms</Link>
                    <Link href={`/${workspaceSlug}/inventory`} className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white">Inventory</Link>
                    <Link href={`/${workspaceSlug}/inbox`} className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white">Inbox</Link>
                    <Link href={`/${workspaceSlug}/alerts`} className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white">Alerts</Link>
                </nav>
                <div className="p-4">
                    <button
                        onClick={logout}
                        className="w-full px-4 py-2 font-bold text-white bg-red-500 rounded-md hover:bg-red-600"
                    >
                        Logout
                    </button>
                </div>
            </div>
            <div className="flex flex-col flex-grow">
                <main className="flex-grow p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}

export default function MainLayout({ children }: { children: React.ReactNode }) {
    return (
        <DashboardRefreshProvider>
            <WorkspaceProvider>
                <MainLayoutContent>{children}</MainLayoutContent>
            </WorkspaceProvider>
        </DashboardRefreshProvider>
    );
}

