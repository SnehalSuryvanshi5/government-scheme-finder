"use client";

import { useRouter } from "next/navigation";

export default function AdminPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold mb-8">
          Admin Dashboard
        </h1>

        <div className="grid md:grid-cols-3 gap-6">

          <button
            onClick={() => router.push("/admin/add-scheme")}
            className="bg-green-600 text-white rounded-xl p-6 hover:bg-green-700"
          >
            <h2 className="text-2xl font-bold">
              Add Scheme
            </h2>

            <p className="mt-3">
              Add new government schemes.
            </p>
          </button>

          <button
            onClick={() => router.push("/admin/manage")}
            className="bg-blue-600 text-white rounded-xl p-6 hover:bg-blue-700"
          >
            <h2 className="text-2xl font-bold">
              Manage Schemes
            </h2>

            <p className="mt-3">
              Update or delete schemes.
            </p>
          </button>

          <button
            onClick={() => router.push("/dashboard")}
            className="bg-gray-700 text-white rounded-xl p-6 hover:bg-gray-800"
          >
            <h2 className="text-2xl font-bold">
              User Dashboard
            </h2>

            <p className="mt-3">
              Go back to dashboard.
            </p>
          </button>

        </div>

      </div>
    </div>
  );
}