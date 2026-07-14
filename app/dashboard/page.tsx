"use client";

import { useEffect, useState } from "react";
import { auth } from "../lib/firebase";
import { onAuthStateChanged, User, signOut } from "firebase/auth";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        router.push("/login");
      } else {
        setUser(currentUser);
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
      <div className="flex items-center justify-center min-h-screen text-2xl font-bold">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">

        {/* Welcome Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8 flex justify-between items-center">

          <div>
            <h1 className="text-3xl font-bold">
              Welcome 👋
            </h1>

            <p className="text-gray-600 mt-2">
              {user.email}
            </p>
          </div>


          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
          >
            Logout
          </button>

        </div>



        {/* Dashboard Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">


          <button
            onClick={() => router.push("/")}
            className="bg-blue-600 text-white rounded-xl p-6 text-left hover:bg-blue-700 transition"
          >
            <h2 className="text-2xl font-bold">
              Browse Schemes
            </h2>

            <p className="mt-3">
              Explore all available government schemes.
            </p>

          </button>



          <button
            onClick={() => router.push("/")}
            className="bg-green-600 text-white rounded-xl p-6 text-left hover:bg-green-700 transition"
          >
            <h2 className="text-2xl font-bold">
              Eligible Schemes
            </h2>

            <p className="mt-3">
              Check schemes based on your profile.
            </p>

          </button>



          <button
            onClick={() => router.push("/saved")}
            className="bg-purple-600 text-white rounded-xl p-6 text-left hover:bg-purple-700 transition"
          >
            <h2 className="text-2xl font-bold">
              Saved Schemes
            </h2>

            <p className="mt-3">
              View your favourite government schemes.
            </p>

          </button>



          <button
            onClick={() => router.push("/profile")}
            className="bg-orange-500 text-white rounded-xl p-6 text-left hover:bg-orange-600 transition"
          >
            <h2 className="text-2xl font-bold">
              My Profile
            </h2>

            <p className="mt-3">
              View your account information.
            </p>

          </button>


        </div>




        {/* Recommended Schemes */}

        <div className="mt-10">

          <h2 className="text-2xl font-bold mb-6">
            Recommended Schemes
          </h2>



          <div className="grid md:grid-cols-3 gap-6">



            <div className="bg-white rounded-xl shadow-md p-5">

              <h3 className="text-xl font-semibold">
                PM Kisan Samman Nidhi
              </h3>

              <p className="text-gray-600 mt-2">
                Financial support for eligible farmers.
              </p>


              <button
                onClick={() => router.push("/")}
                className="mt-4 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
              >
                View Details
              </button>

            </div>




            <div className="bg-white rounded-xl shadow-md p-5">

              <h3 className="text-xl font-semibold">
                Ayushman Bharat
              </h3>

              <p className="text-gray-600 mt-2">
                Health insurance scheme for families.
              </p>


              <button
                onClick={() => router.push("/")}
                className="mt-4 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
              >
                View Details
              </button>

            </div>




            <div className="bg-white rounded-xl shadow-md p-5">

              <h3 className="text-xl font-semibold">
                Sukanya Samriddhi Yojana
              </h3>

              <p className="text-gray-600 mt-2">
                Savings scheme for girl children.
              </p>


              <button
                onClick={() => router.push("/")}
                className="mt-4 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
              >
                View Details
              </button>

            </div>



          </div>

        </div>


      </div>
    </div>
  );
}