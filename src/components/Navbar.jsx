export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50w-full flex justify-between items-center p-4 shadow-md">
      <h1 className="text-xl font-bold">Nails by Nae</h1>
      <div className="space-x-4">
        <a href="#services">Services</a>
        <a href="#gallery">Gallery</a>
        <a href="#booking">Book</a>
      </div>
    </nav>
  );
}