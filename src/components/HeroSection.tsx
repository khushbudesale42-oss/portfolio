const HeroSection = () => {
  return (
    <section className="h-screen flex flex-col justify-center items-center bg-gray-900 text-white text-center px-4">
      <h1 className="text-5xl font-bold mb-4">Hi, I'm Khushbu 👋</h1>
      <p className="text-lg mb-6">
        Computer Engineering Student | Aspiring Software Developer
      </p>
      <a
        href="#contact"
        className="bg-blue-500 px-6 py-2 rounded hover:bg-blue-600"
      >
        Contact Me
      </a>
    </section>
  );
};

export default HeroSection;