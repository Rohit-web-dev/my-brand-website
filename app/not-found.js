export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white px-6">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <p className="text-gray-400 mb-6">
        Page not found. The link you entered does not exist.
      </p>
      <a
        href="/"
        className="px-6 py-3 bg-white text-black rounded-xl"
      >
        Go Back Home
      </a>
    </div>
  );
}
