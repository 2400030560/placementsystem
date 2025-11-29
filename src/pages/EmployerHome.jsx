import DashboardEmployer from "../Components/DashboardEmployer";

export default function EmployerHome() {
  return (
    <DashboardEmployer
      name="Dumpa Sneha Latha Reddy"
      email="dumpasnehalatha@gmail.com"
      jobs={[
        {
          title: 'Software Engineer',
          department: 'Engineering',
          applications: 15,
          date: '2024-01-15'
        },
        {
          title: 'Data Analyst',
          department: 'Analytics',
          applications: 8,
          date: '2024-01-09'
        }
      ]}
    />
  );
}