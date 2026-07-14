"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { auth, db } from "../lib/firebase";
import { onAuthStateChanged, User } from "firebase/auth";
import { collection, getDocs } from "firebase/firestore";
import { useRouter } from "next/navigation";

type Scheme = {
  id: number;
  name: string;
  description: string;
  state: string;
  category: string;
};

export default function SavedPage() {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [savedSchemes, setSavedSchemes] = useState<Scheme[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        router.push("/login");
        return;
      }

      setUser(currentUser);

      const snapshot = await getDocs(
        collection(db, "users", currentUser.uid, "favorites")
      );

      const data: Scheme[] = [];

      snapshot.forEach((doc) => {
        data.push(doc.data() as Scheme);
      });

      setSavedSchemes(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-2xl font-bold">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-6xl mx-auto px-4">

        <h1 className="text-4xl font-bold text-center mb-2">
          Saved Schemes
        </h1>

        <p className="text-center text-gray-600 mb-8">
          {user?.email}
        </p>
                {savedSchemes.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-10 text-center">
            <h2 className="text-2xl font-bold text-gray-700">
              No Saved Schemes
            </h2>

            <p className="text-gray-500 mt-3">
              You haven't saved any government schemes yet.
            </p>

            <button
              onClick={() => router.push("/")}
              className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              Browse Schemes
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {savedSchemes.map((scheme) => (
              <div
                key={scheme.id}
                className="bg-white rounded-xl shadow-lg p-5 hover:shadow-xl transition"
              >
                <h2 className="text-xl font-bold">
                  {scheme.name}
                </h2>

                <p className="text-gray-600 mt-2">
                  {scheme.description}
                </p>

                <div className="flex gap-2 mt-4 flex-wrap">

                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                    {scheme.category}
                  </span>

                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                    {scheme.state}
                  </span>

                </div>

                <Link
                  href={`/scheme/${scheme.id}`}
                  className="block mt-5 text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                >
                  View Details
                </Link>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}