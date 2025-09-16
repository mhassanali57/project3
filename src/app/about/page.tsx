// rafce
const About = () => {
  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold text-center">About Us</h1>
      <p className="text-gray-700 max-w-3xl mx-auto text-center">
        We are a team of passionate developers building modern, fast, and beautiful web experiences.
      </p>

      <div className="grid md:grid-cols-2 gap-6 mt-10">
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold mb-2">Our Mission</h2>
          <p className="text-gray-600">To create high-quality digital solutions using latest technologies.</p>
        </div>
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold mb-2">Our Vision</h2>
          <p className="text-gray-600">To empower businesses with powerful web platforms.</p>
        </div>
      </div>
    </div>
  )
}

export default About
