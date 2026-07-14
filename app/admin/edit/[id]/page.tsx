"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { db } from "../../../lib/firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";

export default function EditSchemePage() {
  const { id } = useParams();
  const router = useRouter();

  const [schemeName, setSchemeName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [state, setState] = useState("");
  const [benefits, setBenefits] = useState("");
  const [eligibility, setEligibility] = useState("");
  const [documents, setDocuments] = useState("");
  const [applyLink, setApplyLink] = useState("");
  const [minAge, setMinAge] = useState("");
  const [gender, setGender] = useState("Any");
  const [occupation, setOccupation] = useState("");

  useEffect(() => {
    const loadScheme = async () => {
      const snap = await getDoc(doc(db, "schemes", id as string));

      if (snap.exists()) {
        const data: any = snap.data();

        setSchemeName(data.name);
        setDescription(data.description);
        setCategory(data.category);
        setState(data.state);
        setBenefits(data.benefits);
        setEligibility(data.eligibility);
        setDocuments(data.documents.join(", "));
        setApplyLink(data.applyLink);
        setMinAge(data.minAge.toString());
        setGender(data.gender);
        setOccupation(data.occupation);
      }
    };

    if (id) loadScheme();
  }, [id]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();

    await updateDoc(doc(db, "schemes", id as string), {
      name: schemeName,
      description,
      category,
      state,
      benefits,
      eligibility,
      documents: documents.split(",").map((d) => d.trim()),
      applyLink,
      minAge: Number(minAge),
      gender,
      occupation,
    });

    alert("Scheme Updated Successfully");

    router.push("/admin/schemes");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-center mb-6">
          Edit Scheme
        </h1>

        <form onSubmit={handleUpdate} className="space-y-4">

          <input className="w-full border p-3 rounded-lg" value={schemeName} onChange={(e)=>setSchemeName(e.target.value)} />

          <textarea className="w-full border p-3 rounded-lg" rows={4} value={description} onChange={(e)=>setDescription(e.target.value)} />

          <input className="w-full border p-3 rounded-lg" value={category} onChange={(e)=>setCategory(e.target.value)} />

          <input className="w-full border p-3 rounded-lg" value={state} onChange={(e)=>setState(e.target.value)} />

          <input className="w-full border p-3 rounded-lg" value={benefits} onChange={(e)=>setBenefits(e.target.value)} />

          <input className="w-full border p-3 rounded-lg" value={eligibility} onChange={(e)=>setEligibility(e.target.value)} />

          <input className="w-full border p-3 rounded-lg" value={documents} onChange={(e)=>setDocuments(e.target.value)} />

          <input className="w-full border p-3 rounded-lg" value={applyLink} onChange={(e)=>setApplyLink(e.target.value)} />

          <input className="w-full border p-3 rounded-lg" type="number" value={minAge} onChange={(e)=>setMinAge(e.target.value)} />

          <select className="w-full border p-3 rounded-lg" value={gender} onChange={(e)=>setGender(e.target.value)}>
            <option>Any</option>
            <option>Male</option>
            <option>Female</option>
          </select>

          <input className="w-full border p-3 rounded-lg" value={occupation} onChange={(e)=>setOccupation(e.target.value)} />

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg"
          >
            Update Scheme
          </button>

        </form>

      </div>
    </div>
  );
}