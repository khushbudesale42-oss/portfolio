const SkillsSection = () => {
  const skills = [
    "C", "Java", "Python", "JavaScript",
    "HTML", "CSS", "Git", "MySQL"
  ];

  return (
    <section id="skills" className="bg-gray-100 py-16 px-6 text-center">
      <h2 className="text-3xl font-bold mb-10">Skills</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded shadow hover:scale-105 transition"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;