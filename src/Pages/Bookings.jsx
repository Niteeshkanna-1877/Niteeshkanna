import React, { useEffect, useState } from "react";
import { FaEdit, FaTrash, FaSave, FaTimes } from "react-icons/fa";

function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    const savedBookings =
      JSON.parse(localStorage.getItem("bookings")) || [];
    setBookings(savedBookings);
  }, []);

  const startEdit = (booking) => {
    setEditId(booking.id);
    setEditData({
      serviceTitle: booking.serviceTitle || "",
      name: booking.name || "",
      phone: booking.phone || "",
      date: booking.date || "",
      duration: booking.duration || "",
      location: booking.location || "",
      createdAt: booking.createdAt || "",
      status: booking.status || "Pending",
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setEditData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const saveEdit = (id) => {
    const updated = bookings.map((booking) =>
      booking.id === id
        ? {
            ...booking,
            ...editData,
          }
        : booking
    );

    setBookings(updated);
    localStorage.setItem("bookings", JSON.stringify(updated));
    setEditId(null);
    setEditData({});
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditData({});
  };

  const deleteBooking = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this booking?"
    );

    if (!confirmDelete) return;

    const updated = bookings.filter((booking) => booking.id !== id);

    setBookings(updated);
    localStorage.setItem("bookings", JSON.stringify(updated));
  };

  const statusClass = (status) => {
    if (status === "Completed") {
      return "bg-green-100 text-green-700 border-green-200";
    }

    if (status === "Cancelled") {
      return "bg-red-100 text-red-700 border-red-200";
    }

    return "bg-yellow-100 text-yellow-700 border-yellow-200";
  };

  const inputClass =
    "w-full min-w-[120px] rounded-lg border border-gray-300 bg-white px-2 py-1 text-xs text-gray-800 outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-300";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-purple-100 p-3 sm:p-5">
      {/* HEADER */}
      <div className="mb-5">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          📅 Bookings
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage and edit all magic show booking requests.
        </p>
      </div>

      {/* EMPTY */}
      {bookings.length === 0 ? (
        <div className="rounded-2xl bg-white p-8 text-center shadow border border-purple-100">
          <h2 className="text-xl font-bold text-gray-800">
            No bookings yet
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Bookings submitted from service details page will appear here.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl bg-white shadow-xl border border-purple-100">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] border-collapse text-sm">
              <thead>
                <tr className="bg-blue-100 text-gray-800">
                  <th className="px-4 py-3 text-left font-bold">S.No</th>
                  <th className="px-4 py-3 text-left font-bold">Service</th>
                  <th className="px-4 py-3 text-left font-bold">Name</th>
                  <th className="px-4 py-3 text-left font-bold">Phone</th>
                  <th className="px-4 py-3 text-left font-bold">Date</th>
                  <th className="px-4 py-3 text-left font-bold">Duration</th>
                  <th className="px-4 py-3 text-left font-bold">Location</th>
                  <th className="px-4 py-3 text-left font-bold">Created</th>
                  <th className="px-4 py-3 text-left font-bold">Status</th>
                  <th className="px-4 py-3 text-center font-bold">Actions</th>
                </tr>
              </thead>

              <tbody>
                {bookings.map((booking, index) => (
                  <tr
                    key={booking.id}
                    className="border-b border-gray-100 hover:bg-purple-50/60 transition"
                  >
                    {/* S.NO */}
                    <td className="px-4 py-3 font-semibold text-gray-700">
                      {index + 1}
                    </td>

                    {/* SERVICE */}
                    <td className="px-4 py-3">
                      {editId === booking.id ? (
                        <input
                          type="text"
                          name="serviceTitle"
                          value={editData.serviceTitle}
                          onChange={handleChange}
                          className={inputClass}
                        />
                      ) : (
                        <p className="font-bold text-gray-900">
                          {booking.serviceTitle}
                        </p>
                      )}
                    </td>

                    {/* NAME */}
                    <td className="px-4 py-3 text-gray-700">
                      {editId === booking.id ? (
                        <input
                          type="text"
                          name="name"
                          value={editData.name}
                          onChange={handleChange}
                          className={inputClass}
                        />
                      ) : (
                        booking.name
                      )}
                    </td>

                    {/* PHONE */}
                    <td className="px-4 py-3 text-gray-700">
                      {editId === booking.id ? (
                        <input
                          type="text"
                          name="phone"
                          value={editData.phone}
                          onChange={handleChange}
                          className={inputClass}
                        />
                      ) : (
                        booking.phone
                      )}
                    </td>

                    {/* DATE */}
                    <td className="px-4 py-3 text-gray-700">
                      {editId === booking.id ? (
                        <input
                          type="date"
                          name="date"
                          value={editData.date}
                          onChange={handleChange}
                          className={inputClass}
                        />
                      ) : (
                        booking.date
                      )}
                    </td>

                    {/* DURATION */}
                    <td className="px-4 py-3 text-gray-700">
                      {editId === booking.id ? (
                        <input
                          type="text"
                          name="duration"
                          value={editData.duration}
                          onChange={handleChange}
                          className={inputClass}
                        />
                      ) : (
                        booking.duration
                      )}
                    </td>

                    {/* LOCATION */}
                    <td className="px-4 py-3 text-gray-700 max-w-[180px]">
                      {editId === booking.id ? (
                        <input
                          type="text"
                          name="location"
                          value={editData.location}
                          onChange={handleChange}
                          className={inputClass}
                        />
                      ) : (
                        booking.location || "-"
                      )}
                    </td>

                    {/* CREATED */}
                    <td className="px-4 py-3 text-gray-500 text-xs">
                      {editId === booking.id ? (
                        <input
                          type="text"
                          name="createdAt"
                          value={editData.createdAt}
                          onChange={handleChange}
                          className={inputClass}
                        />
                      ) : (
                        booking.createdAt
                      )}
                    </td>

                    {/* STATUS */}
                    <td className="px-4 py-3">
                      {editId === booking.id ? (
                        <select
                          name="status"
                          value={editData.status}
                          onChange={handleChange}
                          className={inputClass}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      ) : (
                        <span
                          className={`inline-flex rounded-full border px-3 py-1 text-xs font-bold ${statusClass(
                            booking.status
                          )}`}
                        >
                          {booking.status}
                        </span>
                      )}
                    </td>

                    {/* ACTIONS */}
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-3">
                        {editId === booking.id ? (
                          <>
                            <button
                              onClick={() => saveEdit(booking.id)}
                              className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-green-700 hover:bg-green-200"
                              title="Save"
                            >
                              <FaSave size={14} />
                            </button>

                            <button
                              onClick={cancelEdit}
                              className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200"
                              title="Cancel"
                            >
                              <FaTimes size={14} />
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => startEdit(booking)}
                              className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-700 hover:bg-blue-200"
                              title="Edit"
                            >
                              <FaEdit size={14} />
                            </button>

                            <button
                              onClick={() => deleteBooking(booking.id)}
                              className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100 text-red-700 hover:bg-red-200"
                              title="Delete"
                            >
                              <FaTrash size={14} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default Bookings;