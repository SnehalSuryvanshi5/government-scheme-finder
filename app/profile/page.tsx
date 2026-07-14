"use client";

import { useEffect, useState } from "react";
import { auth, db } from "../lib/firebase";
import { onAuthStateChanged, User, signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { collection, getDocs } from "firebase/firestore";

export default function ProfilePage() {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        router.push("/login");
      } else {
        setUser(currentUser);

        const snapshot = await getDocs(
          collection(db, "users", currentUser.uid, "favorites")
        );

        setSavedCount(snapshot.size);
      }
    });

    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/login");
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-bold">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-gray-100 flex items-center justify-center p-6">

      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl p-8">

        <div className="text-center">

          <div className="w-24 h-24 rounded-full bg-blue-600 text-white flex items-center justify-center text-4xl font-bold mx-auto">
            {user.email?.charAt(0).toUpperCase()}
          </div>

          <h1 className="text-3xl font-bold mt-4">
            My Profile
          </h1>

        </div>

        <div className="mt-8 space-y-5">

          <div className="border rounded-xl p-4">
            <p className="text-gray-500">Name</p>
            <p className="text-xl font-semibold">
              {user.displayName || "User"}
            </p>
          </div>

          <div className="border rounded-xl p-4">
            <p className="text-gray-500">Email</p>
            <p className="text-xl font-semibold">
              {user.email}
            </p>
          </div>

          <div className="border rounded-xl p-4">
            <p className="text-gray-500">Email Verified</p>
            <p className="text-xl font-semibold">
              {user.emailVerified ? "✅ Verified" : "❌ Not Verified"}
            </p>
          </div>

          <div className="border rounded-xl p-4">
            <p className="text-gray-500">Saved Schemes</p>
            <p className="text-2xl font-bold text-blue-600">
              ❤️ {savedCount}
            </p>
          </div>

        </div>

        <div className="grid grid-cols-2 gap-4 mt-8">

          <button
            onClick={() => router.push("/dashboard")}
            className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold"
          >
            Dashboard
          </button>

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-semibold"
          >
            Logout
          </button>

        </div>

      </div>

    </div>
  );
}