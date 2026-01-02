import Navbar from "@/components/Navbar";


export default function Home() {
return (
<>
<Navbar />
<main className="px-8 py-20 max-w-6xl mx-auto">
<h2 className="text-4xl font-bold mb-4">Welcome to My Digital World</h2>
<p className="text-gray-400 max-w-2xl">
I am Rohit Kumar — developer, content creator, writer and storyteller.
This website is my central hub where you can explore everything I create.
</p>


<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
<Card title="Portfolio" desc="Projects & Skills" link="/portfolio" />
<Card title="Content" desc="YouTube & Media" link="/content" />
<Card title="Blogs" desc="Thoughts & Quotes" link="/blogs" />
<Card title="Stories" desc="Fiction & Real Stories" link="/stories" />
<Card title="Courses" desc="Learn from Me" link="/courses" />
</div>
</main>
</>
);
}


function Card({ title, desc, link }) {
return (
<a href={link} className="border border-gray-800 rounded-2xl p-6 hover:bg-gray-900 transition">
<h3 className="text-xl font-semibold mb-2">{title}</h3>
<p className="text-gray-400 text-sm">{desc}</p>
</a>
);
}