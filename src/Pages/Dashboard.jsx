import { useEffect, useState } from "react";

export default function Dashboard() {
  const [active, setActive] = useState(3);
  const [bookings, setBookings] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedBookings = JSON.parse(localStorage.getItem("bookings")) || [];
    setBookings(savedBookings);

    fetch("http://localhost:5000/orders")
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .catch((err) => console.log("Orders API Error:", err));
  }, []);

  const totalBookings = bookings.length;
  const completedShows = bookings.filter((item) => item.status === "Completed").length;
  const pendingShows = bookings.filter((item) => item.status === "Pending").length;
  const cancelledShows = bookings.filter((item) => item.status === "Cancelled").length;

  const totalBookOrders = orders.length;
  const totalBookRevenue = orders.reduce(
    (sum, order) => sum + Number(order.totalAmount || 0),
    0
  );

  const latestOrder =
    orders.length > 0 ? orders[orders.length - 1]?.customer?.name : "No order";

  const topShows = bookings.reduce((acc, booking) => {
    acc[booking.serviceTitle] = (acc[booking.serviceTitle] || 0) + 1;
    return acc;
  }, {});

  const topShowsArray = Object.entries(topShows)
    .map(([title, count]) => ({ title, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);

  const data = [
    { month: "Jan", value: 70, reached: 200, views: "2.1k" },
    { month: "Mar", value: 30, reached: 120, views: "1.2k" },
    { month: "May", value: 15, reached: 80, views: "800k" },
    { month: "Jul", value: 65, reached: 235, views: "3.4k" },
    { month: "Sep", value: 35, reached: 140, views: "1.6k" },
    { month: "Nov", value: 45, reached: 160, views: "2.0k" },
  ];

  const salesByCity = [
    { country: "Kanyakumari", views: "1k", change: "wow" },
    { country: "Coimbatore", views: "2k", change: "excellent" },
    { country: "Chennai", views: "1.5k", change: "good" },
    { country: "Madurai", views: "800", change: "fair" },
    { country: "Salem", views: "1.2k", change: "good" },
    { country: "Tiruchirappalli", views: "900", change: "average" },
  ];

  return (
    <div className="w-full min-h-screen overflow-x-hidden bg-gray-50 px-2 py-3 sm:px-4 lg:px-5">
      <div className="mb-4">
        <h1 className="text-lg sm:text-xl font-bold text-gray-900">
          Dashboard
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-gray-500">
          Welcome to Magic Show Details
        </p>
      </div>

      {/* Stats Cards */}
      <div className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard title="Total Bookings" value={totalBookings} change="total" />
        <StatsCard title="Completed Shows" value={completedShows} change="completed" />
        <StatsCard title="Pending Shows" value={pendingShows} change="pending" />
        <StatsCard title="Cancelled Shows" value={cancelledShows} change="cancelled" />
      </div>

      {/* Book Store Order Cards */}
      <div className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
        <StatsCard title="Book Orders" value={totalBookOrders} change="book store" />
        <StatsCard title="Book Revenue" value={`₹${totalBookRevenue}`} change="total sales" />
        <StatsCard title="Latest Book Customer" value={latestOrder} change="recent order" />
      </div>

      {/* Book Orders Table */}
      <div className="mb-4 rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
        <div className="border-b p-3 sm:p-4">
          <h2 className="text-base sm:text-lg font-bold text-gray-900">
            📦 Book Store Orders
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Orders placed from Book Store cart
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-sky-100 text-black">
              <tr>
                <th className="p-3 text-sm">Customer</th>
                <th className="p-3 text-sm">Phone</th>
                <th className="p-3 text-sm">Books</th>
                <th className="p-3 text-sm">Payment</th>
                <th className="p-3 text-sm">Total</th>
                <th className="p-3 text-sm">Status</th>
                <th className="p-3 text-sm">Date</th>
              </tr>
            </thead>

            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-4 text-center text-gray-500 text-sm">
                    No book orders yet
                  </td>
                </tr>
              ) : (
                orders
                  .slice()
                  .reverse()
                  .map((order) => (
                    <tr key={order.id} className="border-b hover:bg-gray-50">
                      <td className="p-3 font-bold text-sm">
                        {order.customer?.name}
                      </td>

                      <td className="p-3 text-sm">
                        {order.customer?.phone}
                      </td>

                      <td className="p-3 text-sm">
                        {order.items?.map((item) => (
                          <div key={item.id} className="mb-1">
                            {item.title} × {item.quantity}
                          </div>
                        ))}
                      </td>

                      <td className="p-3 text-sm">
                        {order.customer?.payment}
                      </td>

                      <td className="p-3 font-bold text-green-600 text-sm">
                        ₹{order.totalAmount}
                      </td>

                      <td className="p-3">
                        <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-bold text-green-700">
                          {order.status}
                        </span>
                      </td>

                      <td className="p-3 text-sm text-gray-500">
                        {order.date}
                      </td>
                    </tr>
                  ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Top Section */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[320px_minmax(0,1fr)]">
        <div className="rounded-xl border border-gray-200 bg-white p-3 sm:p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="text-base sm:text-lg font-bold text-gray-900">
              Shows by City
            </h2>
            <span className="shrink-0 cursor-pointer text-xs sm:text-sm font-medium text-gray-500 hover:text-gray-700">
              View All
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2 xs:grid-cols-2 sm:grid-cols-3 xl:grid-cols-2">
            {salesByCity.map((item) => (
              <LocationCard
                key={item.country}
                country={item.country}
                views={item.views}
                change={item.change}
              />
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-3 sm:p-4 shadow-sm min-w-0">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="text-base sm:text-lg font-bold text-gray-900">
              Performance Overview
            </h2>
            <span className="shrink-0 cursor-pointer text-xs sm:text-sm font-medium text-gray-500 hover:text-gray-700">
              View All
            </span>
          </div>

          <div className="relative overflow-x-auto rounded-xl border border-gray-200 p-2 sm:p-3">
            <div className="min-w-[500px]">
              {active !== null && (
                <div
                  className="absolute top-3 z-20 rounded-lg border border-gray-100 bg-white px-3 py-2 shadow-lg transition-all duration-300"
                  style={{
                    left: `clamp(15px, ${active * 14 + 20}%, calc(100% - 140px))`,
                  }}
                >
                  <p className="text-xs font-semibold text-gray-800">
                    {data[active].month} 2024
                  </p>
                  <div className="mt-1 space-y-1 text-xs text-gray-500">
                    <p>
                      <span className="mr-2 inline-block h-2 w-2 rounded-full bg-purple-200" />
                      Total Reached
                      <span className="ml-2 font-semibold text-gray-800">
                        {data[active].reached}
                      </span>
                    </p>
                    <p>
                      <span className="mr-2 inline-block h-2 w-2 rounded-full bg-purple-600" />
                      Total Views
                      <span className="ml-2 font-semibold text-gray-800">
                        {data[active].views}
                      </span>
                    </p>
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <div className="flex h-40 flex-col justify-between pt-2 text-xs text-gray-400">
                  <span>10</span>
                  <span>8</span>
                  <span>6</span>
                  <span>4</span>
                  <span>2</span>
                  <span>0</span>
                </div>

                <div className="relative flex-1">
                  <div className="pointer-events-none absolute inset-0 flex flex-col justify-between pb-6 pt-2">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="border-t border-dashed border-gray-200" />
                    ))}
                  </div>

                  <div className="relative z-10 flex h-40 items-end justify-between gap-3 pt-2">
                    {data.map((item, index) => (
                      <div
                        key={item.month}
                        className="flex flex-1 flex-col items-center"
                        onMouseEnter={() => setActive(index)}
                        onClick={() => setActive(index)}
                      >
                        <span className="mb-1 text-xs font-semibold text-gray-400">
                          {item.value}%
                        </span>

                        <div className="relative flex h-32 w-full items-end justify-center">
                          <div className="absolute bottom-0 h-full w-6 rounded-lg bg-purple-100/60 sm:w-8" />
                          <div
                            className={`relative w-6 rounded-lg transition-all duration-300 sm:w-8 ${
                              active === index
                                ? "scale-105 bg-gradient-to-b from-purple-500 to-indigo-600 shadow-lg"
                                : "bg-purple-400"
                            }`}
                            style={{ height: `${item.value}%` }}
                          />
                        </div>

                        <span
                          className={`mt-2 text-xs ${
                            active === index
                              ? "font-semibold text-purple-600"
                              : "text-gray-500"
                          }`}
                        >
                          {item.month}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-2 text-xs text-gray-400 sm:hidden">
            Swipe left/right to view full chart
          </p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-xl border border-gray-200 bg-white p-3 sm:p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="text-base sm:text-lg font-bold text-gray-900">
              Top Shows Reach
            </h2>
            <span className="shrink-0 cursor-pointer text-xs sm:text-sm font-medium text-gray-500 hover:text-gray-700">
              View All
            </span>
          </div>

          <div className="space-y-3">
            {topShowsArray.length > 0 ? (
              topShowsArray.map((item, index) => (
                <ProductRow
                  key={item.title}
                  emoji={index === 0 ? "🪄" : index === 1 ? "🎩" : "✨"}
                  title={item.title}
                  shows={`Bookings: ${item.count}`}
                  reached={`${item.count}`}
                  views={`${item.count}`}
                />
              ))
            ) : (
              <>
                <ProductRow emoji="🪄" title="No bookings yet" shows="Start booking from service page" reached="0" views="0" />
                <ProductRow emoji="🎩" title="Stage Magic" shows="Waiting for booking" reached="0" views="0" />
                <ProductRow emoji="✨" title="Close-up Magic" shows="Waiting for booking" reached="0" views="0" />
              </>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-3 sm:p-4 shadow-sm">
          <div className="mb-3">
            <h2 className="text-base sm:text-lg font-bold text-gray-900">
              Recent Bookings
            </h2>
          </div>

          <div className="space-y-3">
            {bookings.length > 0 ? (
              bookings.slice(0, 3).map((booking) => (
                <MemberRow
                  key={booking.id}
                  image={booking.serviceImage}
                  name={booking.name}
                  role={`${booking.serviceTitle} • ${booking.status}`}
                />
              ))
            ) : (
              <>
                <MemberRow image="https://i.pravatar.cc/100?img=12" name="No recent booking" role="Booking details will show here" />
                <MemberRow image="https://i.pravatar.cc/100?img=32" name="Waiting for customer" role="Submit booking from service page" />
                <MemberRow image="https://i.pravatar.cc/100?img=47" name="No data" role="No booking added yet" />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatsCard({ title, value, change }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-3 sm:p-4 shadow-sm transition hover:shadow-md">
      <p className="text-xs font-medium text-gray-500">{title}</p>
      <h3 className="mt-1 text-lg sm:text-xl font-bold text-gray-900">
        {value}
      </h3>
      <p className="mt-1 text-xs font-medium text-green-600">{change}</p>
    </div>
  );
}

function LocationCard({ country, views, change }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-3 shadow-sm transition hover:shadow-md">
      <div className="mb-2 h-6 w-6 rounded-lg bg-red-100" />
      <p className="break-words text-xs font-semibold text-gray-800">
        {country}
      </p>
      <p className="mt-1 text-sm font-bold text-gray-900">{views}</p>
      <p className="text-xs text-gray-400">{change}</p>
    </div>
  );
}

function ProductRow({ emoji, title, shows, reached, views }) {
  return (
    <div className="flex flex-col gap-2 rounded-lg p-2 transition hover:bg-gray-50 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-center gap-2">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-100 text-lg">
          {emoji}
        </div>

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-gray-900">{title}</p>
          <p className="text-xs text-gray-400">{shows}</p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 sm:justify-end">
        <span className="rounded-lg bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700">
          {reached}
        </span>

        <div className="text-right">
          <span className="text-sm sm:text-base font-bold text-gray-900">
            {views}
          </span>
          <span className="ml-1 text-xs text-gray-400">sold</span>
        </div>

        <button className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition hover:bg-blue-50 hover:text-blue-600">
          ↗
        </button>
      </div>
    </div>
  );
}

function MemberRow({ image, name, role }) {
  return (
    <div className="flex flex-col gap-2 rounded-lg p-2 transition hover:bg-gray-50 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-center gap-2">
        <img
          src={image}
          alt={name}
          className="h-8 w-8 shrink-0 rounded-full object-cover"
        />

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-gray-900">{name}</p>
          <p className="text-xs text-gray-400">{role}</p>
        </div>
      </div>

      <div className="flex items-center gap-1 self-end sm:self-auto">
        <button className="flex h-7 w-7 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:bg-gray-100">
          ✉
        </button>
        <button className="flex h-7 w-7 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:bg-gray-100">
          📞
        </button>
      </div>
    </div>
  );
}
