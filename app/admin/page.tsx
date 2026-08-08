export default function AdminPage() {
  return (
    <section>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="card-glass p-6">
          <h3 className="text-2xl font-semibold">Total Registrations</h3>
          <p className="text-4xl mt-4">—</p>
        </div>
        <div className="card-glass p-6">
          <h3 className="text-2xl font-semibold">Pending Reviews</h3>
          <p className="text-4xl mt-4">—</p>
        </div>
        <div className="card-glass p-6">
          <h3 className="text-2xl font-semibold">Assigned Mentors</h3>
          <p className="text-4xl mt-4">—</p>
        </div>
      </div>

      <section className="mt-8">
        <h2 className="text-xl font-semibold mb-4">Search Participants</h2>
        <div className="card-glass p-4">Search UI placeholder</div>
      </section>
    </section>
  );
}