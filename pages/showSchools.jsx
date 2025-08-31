import { useEffect, useState } from "react";
import SchoolCard from "@/components/SchoolCard";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/schools").then((res) => res.json()).then(setSchools).finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-semibold mb-4">Schools</h1>
      {schools.length === 0 ? <p>No schools found.</p> : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {schools.map((school) => <SchoolCard key={school.id} school={school} />)}
        </div>
      )}
    </div>
  );
}
