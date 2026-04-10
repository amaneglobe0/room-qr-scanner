import React, { useState } from "react";
import { COMPLAINT_TYPES } from "../data/menuData";
import { useApp } from "../hooks/useApp";

export default function Complaint() {
  const { handleBack } = useApp();

  const [selectedIssue, setSelectedIssue] = useState("");
  const [details, setDetails] = useState("");
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Issue Category:", selectedIssue);
    console.log("Details:", details);
    alert("Complaint submitted!");
  };

  return (
    <div className="bg-[#fafaf9] min-h-screen relative">

      {/* MAIN CONTENT */}
      <div className="max-w-md mx-auto p-4 text-[#1a1a1a]">
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={handleBack}
            className="w-8 h-8 rounded-lg border border-[#e0dfd8] bg-white flex items-center justify-center"
          >
            <i className="bi bi-chevron-left" />
          </button>

          <div>
            <h2 className="text-xl font-semibold">Report an Issue</h2>
            <p className="text-gray-500 text-sm">
              We apologize for any inconvenience
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Issue Category */}
          <fieldset>
            <legend className="text-xs font-semibold text-[#a3a29f] mb-2 uppercase">
              Issue Category
            </legend>

            <div className="flex flex-col gap-3">
              {COMPLAINT_TYPES.map((type) => (
                <label
                  key={type}
                  className="flex items-center gap-3 rounded-lg border border-[#e0dfd8] py-3 px-4 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="issueCategory"
                    value={type}
                    checked={selectedIssue === type}
                    onChange={() => setSelectedIssue(type)}
                    className="accent-orange-500"
                    required
                  />
                  <span className="text-sm font-semibold">{type}</span>
                </label>
              ))}
            </div>
          </fieldset>

          {/* OPEN MODAL BUTTON */}
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="w-full border border-gray-400 py-3 rounded-lg text-sm text-gray-600"
          >
            {details ? "Edit Description" : "Describe the problem?"}
          </button>

        </form>
      </div>

      {/* FIXED SUBMIT BUTTON */}
      {/* SUBMIT BUTTON IN NORMAL FLOW */}
<div className="max-w-md mx-auto px-4">
  <button
    onClick={handleSubmit}
    className="w-full bg-orange-400 text-white font-semibold py-3 rounded-lg shadow-md"
  >
    Submit Complaint
  </button>
</div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-[90%] max-w-md rounded-xl p-4">
            <h3 className="text-lg font-semibold mb-3">
              Describe the problem
            </h3>

            <textarea
              rows={5}
              className="w-full border border-gray-300 rounded-lg p-3 text-sm"
              placeholder="Write your issue..."
              value={details}
              onChange={(e) => setDetails(e.target.value)}
            />

            {/* Modal Buttons */}
            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 text-gray-500"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-orange-400 text-white rounded-lg"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}