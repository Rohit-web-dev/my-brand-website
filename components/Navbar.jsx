import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
    return (
        <nav className="flex justify-between items-center px-8 py-4 border-b border-gray-800">
            <h1 className="text-xl font-bold">Rohit Kumar</h1>
            <div className="flex items-center gap-6 text-sm">
                <Link href="/">Home</Link>
                <Link href="/portfolio">Portfolio</Link>
                <Link href="/content">Content</Link>
                <Link href="/blogs">Blogs</Link>
                <Link href="/stories">Stories</Link>
                <Link href="/courses">Courses</Link>
                <Link href="/about">About</Link>
                <Link href="/contact">Contact</Link>
                <ThemeToggle />
            </div>
        </nav>
    );
}