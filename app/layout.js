import "./globals.css";

export const metadata = {
title: "Rohit Kumar | Digital Creator",
description: "Personal brand hub – portfolio, content, blogs, stories & courses",
};


export default function RootLayout({ children }) {
return (
<html lang="en">
<body className="bg-white text-gray-900 dark:bg-gray-950 dark:text-white transition-colors">
{children}
</body>
</html>
);
}