import { useState } from "react";

export default function BookingModal() {
  const [open, setOpen] = useState(false);

  return (
    <section id="booking" className="text-center py-12">
      <button
        onClick={() => setOpen(true)}
        className="px-6 py-2 bg-black text-white rounded-xl"
      >
        Book Now
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-80">
            <h2 className="text-lg font-bold mb-4">Book Appointment</h2>

            <input
              type="text"
              placeholder="Name"
              className="border p-2 w-full mb-2"
            />
            <input
              type="date"
              className="border p-2 w-full mb-2"
            />

            <button
              onClick={() => setOpen(false)}
              className="mt-2 px-4 py-2 bg-black text-white rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}