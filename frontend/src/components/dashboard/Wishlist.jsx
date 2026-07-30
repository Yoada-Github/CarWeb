const Wishlist = ({ cars }) => {
  return (
    <div className="bg-white rounded-3xl p-8">
      <h2 className="text-2xl font-bold mb-6">Saved Vehicles</h2>

      <div className="grid md:grid-cols-2 gap-6">
        {cars.map((car) => (
          <div key={car.id} className="border rounded-2xl overflow-hidden">
            <img src={car.image} className="h-48 w-full object-cover" />

            <div className="p-5">
              <h3 className="font-bold">{car.name}</h3>

              <p className="text-red-600 font-bold">
                ${car.price.toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
