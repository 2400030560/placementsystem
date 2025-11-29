import DashboardStudent from "../Components/DashboardStudent";

export default function StudentHome() {
  return (
    <DashboardStudent
      name="Durga Sneha Latha Reddy"
      email="dumpasnehalatha@gmail.com"
      applications={3}
      pending={1}
      successRate={33}
      job={{
        company: 'TechCorp Inc.',
        location: 'New York, NY',
        position: 'Full Stack Developer',
        description: 'Work with React, Node.js and modern web technologies.',
        salary: '$70,000 - $90,000'
      }}
    />
  );
}