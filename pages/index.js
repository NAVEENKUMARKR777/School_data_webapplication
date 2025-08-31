export async function getServerSideProps() {
  return { redirect: { destination: "/showSchools", permanent: false } };
}

export default function Home() { return null; }
