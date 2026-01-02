import Navbar from "@/components/Navbar";


import { redirect } from "next/navigation";


export default function PortfolioRedirect() {
    redirect("https://astonishing-pavlova-b1de66.netlify.app/");
}
return (
    <>
        <Navbar />
        <main className="px-8 py-20 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">My Portfolio</h2>
            <p className="text-gray-400">Here you can explore my projects, skills and experience.</p>
        </main>
    </>
);