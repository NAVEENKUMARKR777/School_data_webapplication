import Image from "next/image";

export default function SchoolCard({ school }) {
  return (
    <div className="bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300">
      <Image src={school.image || "/placeholder.svg"} alt={school.name} width={400} height={250} className="object-cover w-full h-48" />
      <div className="p-4">
        <h2 className="font-semibold text-lg mb-1 truncate">{school.name}</h2>
        <p className="text-sm text-gray-600 truncate">{school.address}, {school.city}</p>
      </div>
    </div>
  );
}
