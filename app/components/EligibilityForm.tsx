"use client";

type EligibilityFormProps = {
  age: string;
  setAge: (value: string) => void;
  gender: string;
  setGender: (value: string) => void;
  occupation: string;
  setOccupation: (value: string) => void;
};

export default function EligibilityForm({
  age,
  setAge,
  gender,
  setGender,
  occupation,
  setOccupation,
}: EligibilityFormProps) {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-5xl mx-auto px-4">

        <h2 className="text-3xl font-bold text-center mb-8">
          AI Eligibility Checker
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div>
            <label className="block font-semibold mb-2">
              Age
            </label>

            <input
              type="number"
              placeholder="Enter your age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Gender
            </label>

            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="w-full border rounded-lg p-3"
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Any">Other</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-2">
              Occupation
            </label>

            <input
              type="text"
              placeholder="Farmer / Student / Any"
              value={occupation}
              onChange={(e) => setOccupation(e.target.value)}
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

        </div>
                <div className="mt-8 text-center">

          <button
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition"
          >
            🤖 Find Best Schemes
          </button>

        </div>

        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">

          <h3 className="text-xl font-bold text-blue-700 mb-3">
            AI Recommendation
          </h3>

          <p className="text-gray-700">
            Fill your age, gender and occupation above, then browse the
            available schemes below. The system automatically recommends
            schemes that best match your profile.
          </p>

          <ul className="list-disc pl-6 mt-4 text-gray-600 space-y-2">
            <li>✔ Age-based eligibility</li>
            <li>✔ Gender-based eligibility</li>
            <li>✔ Occupation-based eligibility</li>
            <li>✔ State-wise scheme filtering</li>
          </ul>

        </div>

      </div>
    </section>
  );
}