import Link from "next/link";

export default function NavBar() {
  return (
    <header className="bg-white shadow sticky top-0 z-20">
      <nav className="container mx-auto px-4 flex items-center justify-between h-14">
        <Link href="/showSchools" className="text-xl font-semibold text-primary">SchoolFinder</Link>
        <div className="space-x-4 text-sm font-medium">
          <Link href="/showSchools" className="hover:text-primary-dark">Schools</Link>
          <Link href="/addSchool" className="bg-primary hover:bg-primary-dark text-white px-3 py-2 rounded">Add School</Link>
        </div>
      </nav>
    </header>
  );
}
