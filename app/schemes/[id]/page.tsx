"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../lib/firebase";

type Scheme = {
  id: string;
  name: string;
  description: string;
  benefits: string;
  eligibility: string;
  documents: string[];
  applyLink: string;
  state: string;
  category: string;
};

export default function SchemeDetailsPage() {
  const { id } = useParams();
  const router = useRouter();

  const [scheme, setScheme] = useState<Scheme | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchScheme = async () => {
      try {
        const docRef = doc(db, "schemes", id as string);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setScheme({
            id: docSnap.id,
            ...(docSnap.data() as Omit<Scheme, "id">),
          });
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchScheme();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-bold">
        Loading...
      </div>
    );
  }

  if (!scheme) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center">
        <h1 className="text-3xl font-bold text-red-600">
          Scheme Not Found
        </h1>

        <button
          onClick={() => router.back()}
          className="mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-8">

        <button
          onClick={() => router.back()}
          className="mb-8 bg-gray-800 text-white px-5 py-2 rounded-lg hover:bg-black transition"
        >
          ← Back
        </button>

        <h1 className="text-4xl font-bold text-blue-700 mb-8">
          {scheme.name}
        </h1>

        <div className="space-y-6">

          <div className="border rounded-xl p-5">
            <h2 className="text-2xl font-bold mb-2">
              📄 Description
            </h2>
            <p className="text-gray-700">
              {scheme.description}
            </p>
          </div>

          <div className="border rounded-xl p-5">
            <h2 className="text-2xl font-bold mb-2">
              🎁 Benefits
            </h2>
            <p className="text-gray-700">
              {scheme.benefits}
            </p>
          </div>

          <div className="border rounded-xl p-5">
            <h2 className="text-2xl font-bold mb-2">
              ✅ Eligibility
            </h2>
            <p className="text-gray-700">
              {scheme.eligibility}
            </p>
          </div>

          <div className="border rounded-xl p-5">
            <h2 className="text-2xl font-bold mb-2">
              📑 Required Documents
            </h2>

            <ul className="list-disc pl-6 text-gray-700">
              {scheme.documents?.map((docName, index) => (
                <li key={index}>
                  {docName}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid md:grid-cols-2 gap-5">

            <div className="border rounded-xl p-5">
              <h2 className="text-xl font-bold mb-2">
                🌍 State
              </h2>
              <p>{scheme.state}</p>
            </div>

            <div className="border rounded-xl p-5">
              <h2 className="text-xl font-bold mb-2">
                🏷 Category
              </h2>
              <p>{scheme.category}</p>
            </div>

          </div>

          <div className="text-center mt-8">

            <a
              href={scheme.applyLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl text-lg font-semibold inline-block"
            >
              🚀 Apply Now
            </a>

          </div>

        </div>

      </div>
    </div>
  );
}