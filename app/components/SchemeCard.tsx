"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { auth, db } from "../lib/firebase";

import { onAuthStateChanged, User } from "firebase/auth";

import {
  collection,
  getDocs,
  doc,
  getDoc,
  setDoc,
  deleteDoc,
} from "firebase/firestore";

type Scheme = {
  id: string;
  name: string;
  description: string;
  state: string;
  category: string;
  benefits: string;
  eligibility: string;
  documents: string[];
  applyLink: string;
  minAge: number;
  gender: string;
  occupation: string;
};

type SchemeCardProps = {
  search: string;
  selectedCategory: string;
  selectedState: string;
  age: string;
  gender: string;
  occupation: string;
};

export default function SchemeCard({
  search,
  selectedCategory,
  selectedState,
  age,
  gender,
  occupation,
}: SchemeCardProps) {

  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [user, setUser] = useState<User | null>(null);


  // Get Current User
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);


  // Load Schemes From Firestore
  useEffect(() => {

    const loadSchemes = async () => {

      const snapshot = await getDocs(
        collection(db, "schemes")
      );

      const data: Scheme[] = [];

      snapshot.forEach((item) => {

        data.push({
          id: item.id,
          ...(item.data() as Omit<Scheme, "id">),
        });

      });

      setSchemes(data);

    };


    loadSchemes();

  }, []);



  // Load Favourite Schemes
  useEffect(() => {

    const loadFavorites = async () => {

      if (!user) return;


      const snapshot = await getDocs(
        collection(
          db,
          "users",
          user.uid,
          "favorites"
        )
      );


      const ids:string[] = [];


      snapshot.forEach((item)=>{

        ids.push(item.id);

      });


      setFavorites(ids);

    };


    loadFavorites();

  }, [user]);




  // Favourite Toggle
  const toggleFavorite = async (
    scheme: Scheme
  ) => {


    if(!user){

      alert("Please login first.");
      return;

    }


    const ref = doc(
      db,
      "users",
      user.uid,
      "favorites",
      scheme.id
    );


    if(favorites.includes(scheme.id)){


      await deleteDoc(ref);


      setFavorites((prev)=>
        prev.filter(
          (id)=>id !== scheme.id
        )
      );


      alert("Removed from Saved Schemes");


    }else{


      await setDoc(ref, scheme);


      setFavorites((prev)=>[
        ...prev,
        scheme.id
      ]);


      alert("Scheme Saved Successfully");

    }

  };




  // Filter Schemes

  const filteredSchemes = schemes.filter(
    (scheme)=>{


      const matchesSearch =
        scheme.name
        .toLowerCase()
        .includes(
          search.toLowerCase()
        );


      const matchesCategory =
        selectedCategory === "" ||
        scheme.category === selectedCategory;



      const matchesState =
        selectedState === "" ||
        selectedState === "All" ||
        scheme.state === selectedState ||
        scheme.state === "All India";



      const matchesAge =
        age === "" ||
        Number(age) >= scheme.minAge;



      const matchesGender =
        gender === "" ||
        gender === "Any" ||
        scheme.gender === "Any" ||
        scheme.gender === gender;



      const matchesOccupation =
        occupation === "" ||
        scheme.occupation === "Any" ||
        scheme.occupation
        .toLowerCase()
        ===
        occupation.toLowerCase();



      return (
        matchesSearch &&
        matchesCategory &&
        matchesState &&
        matchesAge &&
        matchesGender &&
        matchesOccupation
      );

    }
  );




  return (

    <section className="py-10">

      <div className="max-w-6xl mx-auto px-4">


        <h2 className="text-3xl font-bold text-center mb-8">
          Available Schemes
        </h2>



        {
          filteredSchemes.length === 0 ?

          (

            <div className="text-center text-red-500 text-xl">
              No Scheme Found
            </div>

          )

          :

          (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">


          {
            filteredSchemes.map((scheme)=>(


              <div
                key={scheme.id}
                className="bg-white rounded-xl shadow-lg p-5 hover:shadow-xl transition"
              >


                <h3 className="text-xl font-bold">
                  {scheme.name}
                </h3>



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




                <button

                  onClick={()=>
                    toggleFavorite(scheme)
                  }

                  className={`mt-5 w-full py-2 rounded-lg transition ${
                    favorites.includes(scheme.id)
                    ?
                    "bg-red-500 text-white"
                    :
                    "border border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                  }`}

                >

                  {
                    favorites.includes(scheme.id)
                    ?
                    "❤️ Saved"
                    :
                    "🤍 Save Scheme"
                  }


                </button>




                <Link

                  href={`/schemes/${scheme.id}`}

                  className="block mt-3 text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"

                >

                  View Details

                </Link>



              </div>


            ))
          }


          </div>

          )

        }



      </div>

    </section>

  );

}
