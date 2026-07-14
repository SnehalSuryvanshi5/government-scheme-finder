"use client";

import { useEffect, useState } from "react";
import { db } from "../../lib/firebase";
import {
  collection,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";
import Link from "next/link";

type Scheme = {
  id: string;
  name: string;
  category: string;
  state: string;
};

export default function ManageSchemesPage() {
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [loading, setLoading] = useState(true);

  const loadSchemes = async () => {
    try {
      const snapshot = await getDocs(collection(db, "schemes"));

      const data: Scheme[] = [];

      snapshot.forEach((item) => {
        data.push({
          id: item.id,
          ...(item.data() as Omit<Scheme, "id">),
        });
      });

      setSchemes(data);

    } catch (error) {
      console.log(error);

    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    loadSchemes();
  }, []);


  const deleteScheme = async (id: string) => {

    const confirmDelete = confirm(
      "Are you sure you want to delete this scheme?"
    );


    if (!confirmDelete) return;


    await deleteDoc(doc(db, "schemes", id));


    alert("Scheme Deleted Successfully");


    loadSchemes();

  };


  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-bold">
        Loading...
      </div>
    );
  }


  return (

    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-6xl mx-auto">


        <h1 className="text-4xl font-bold text-center text-blue-700 mb-8">
          Manage Government Schemes
        </h1>



        <div className="grid gap-5">


          {schemes.map((scheme) => (


            <div
              key={scheme.id}
              className="bg-white shadow-lg rounded-xl p-6 flex justify-between items-center"
            >


              <div>


                <h2 className="text-2xl font-bold">
                  {scheme.name}
                </h2>


                <p className="text-gray-600">
                  {scheme.category}
                </p>


                <p className="text-gray-500">
                  {scheme.state}
                </p>


              </div>



              <div className="flex gap-3">


                {/* View Button */}

                <Link
                  href={`/schemes/${scheme.id}`}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                >
                  View
                </Link>



                {/* Edit Button */}

                <Link
                  href={`/admin/edit/${scheme.id}`}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
                >
                  Edit
                </Link>




                {/* Delete Button */}

                <button
                  onClick={() => deleteScheme(scheme.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                >
                  Delete
                </button>



              </div>


            </div>


          ))}


        </div>


      </div>


    </div>

  );
}