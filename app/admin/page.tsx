"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../lib/firebase";


export default function AdminPage() {

  const router = useRouter();

  const [loading, setLoading] = useState(true);


  useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, (user) => {


      if (!user) {

        router.push("/login");

        return;

      }


      if (user.email !== "snehalsuryvanshi5@gmail.com") {

        alert("You are not authorized to access Admin Panel");

        router.push("/dashboard");

        return;

      }


      setLoading(false);


    });


    return () => unsubscribe();


  }, [router]);



  const handleLogout = async () => {

    await signOut(auth);

    router.push("/login");

  };



  if (loading) {

    return (

      <div className="min-h-screen flex items-center justify-center text-2xl font-bold">

        Checking Admin Access...

      </div>

    );

  }



  return (

    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">


      <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-2xl">



        <h1 className="text-4xl font-bold text-center text-blue-700 mb-8">
          Admin Panel
        </h1>



        <div className="grid gap-5">



          <button
            onClick={() => router.push("/admin/add-scheme")}
            className="bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl text-xl font-semibold"
          >
            ➕ Add New Scheme
          </button>



          <button
            onClick={() => router.push("/admin/schemes")}
            className="bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl text-xl font-semibold"
          >
            📋 Manage Schemes
          </button>



          <button
            onClick={() => router.push("/dashboard")}
            className="bg-gray-700 hover:bg-black text-white py-4 rounded-xl text-xl font-semibold"
          >
            🏠 Back to Dashboard
          </button>



          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl text-xl font-semibold"
          >
            🚪 Logout
          </button>



        </div>


      </div>


    </div>

  );
}