// rafce
const Home = () => {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center">
        <h1 className="text-5xl font-bold mb-4">Welcome to My  Website</h1>
        <p className="text-gray-600 mb-6">Built with Next.js 15, TypeScript & Tailwind CSS</p>
        <img src="/hero.jpg" alt="Hero" className="mx-auto rounded-lg shadow-md w-100 max-w-3xl" />
      </section>

      {/* Features Section */}
      <section>
        <h2 className="text-3xl font-semibold mb-6 text-center">Our Features</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {['Fast', 'Responsive', 'Modern'].map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">{feature}</h3>
              <p className="text-gray-600">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-blue-600 text-white p-8 rounded-lg text-center">
        <h2 className="text-2xl font-semibold mb-2">Get Started Today!</h2>
        <p>Explore the About or Contact pages to learn more.</p>
      </section>
    </div>
  )
}

export default Home
