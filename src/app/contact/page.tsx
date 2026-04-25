export default function Contact() {
  return (
    <div className="p-6 text-center">

      <h1 className="text-3xl font-bold mb-4">Book an Event 📅</h1>

      <form className="max-w-md mx-auto flex flex-col gap-4">

        <input
          type="text"
          placeholder="Your Name"
          className="p-2 border rounded"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="p-2 border rounded"
        />

        <input
          type="text"
          placeholder="Event Type"
          className="p-2 border rounded"
        />

        <input
          type="date"
          className="p-2 border rounded"
        />

        <button className="bg-purple-700 text-white p-2 rounded hover:bg-purple-800">
          Book Now
        </button>

      </form>

    </div>
  );
}