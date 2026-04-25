import Image from "next/image";

export default function Home() {
  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold text-center mb-6">
        Upcoming Events 🎊
      </h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">

        {/* Event 1 */}
        <div className="bg-white p-4 rounded shadow text-center">
          <Image
            src="/event1.jpg"
            alt="Event 1"
            width={300}
            height={200}
            className="mx-auto rounded"
          />
          <h2 className="mt-2 font-semibold">Wedding Event</h2>
        </div>

        {/* Event 2 */}
        <div className="bg-white p-4 rounded shadow text-center">
          <Image
            src="/event2.jpg"
            alt="Event 2"
            width={300}
            height={200}
            className="mx-auto rounded"
          />
          <h2 className="mt-2 font-semibold">Corporate Meeting</h2>
        </div>

        {/* Event 3 */}
        <div className="bg-white p-4 rounded shadow text-center">
          <Image
            src="/event3.jpg"
            alt="Event 3"
            width={300}
            height={200}
            className="mx-auto rounded"
          />
          <h2 className="mt-2 font-semibold">Birthday Party</h2>
        </div>

      </div>

    </div>
  );
}