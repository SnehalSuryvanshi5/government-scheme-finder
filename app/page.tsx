"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./lib/firebase";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import Categories from "./components/Categories";
import StateFilter from "./components/StateFilter";
import EligibilityForm from "./components/EligibilityForm";
import SchemeCard from "./components/SchemeCard";
import Footer from "./components/Footer";

export default function Home() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedState, setSelectedState] = useState("");

  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [occupation, setOccupation] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.push("/login");
      } else {
        setLoading(false);
      }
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
    <main className="min-h-screen bg-gray-100">
      <Navbar />

      <Hero />

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <Categories
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <StateFilter
        selectedState={selectedState}
        setSelectedState={setSelectedState}
      />

      <EligibilityForm
        age={age}
        setAge={setAge}
        gender={gender}
        setGender={setGender}
        occupation={occupation}
        setOccupation={setOccupation}
      />

      <SchemeCard
        search={search}
        selectedCategory={selectedCategory}
        selectedState={selectedState}
        age={age}
        gender={gender}
        occupation={occupation}
      />

      <Footer />
    </main>
  );
}