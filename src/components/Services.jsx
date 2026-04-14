import { services } from "../data/services";

export default function Services() {
  return (
    <section id="services" className="py-12">
      <h2 className="text-2xl font-bold text-center mb-6">Services</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-6">
        {services.map((service, index) => (
          <div key={index} className="p-4 border rounded-xl shadow">
            <h3 className="font-semibold">{service.name}</h3>
            <p className="text-sm text-gray-600">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}