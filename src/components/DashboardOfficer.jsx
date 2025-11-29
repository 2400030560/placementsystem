export default function DashboardOfficer({ name, email, stats, departments, companies }) {
  return (
    <div className="dashboard">
      <header>
        <h1>Placement Officer Dashboard</h1>
        <p>{name} | {email}</p>
        <button>Current Academic Year</button>
        <button>Export Report</button>
      </header>

      <div className="stats">
        <div>Total Students: {stats.students}</div>
        <div>Active Companies: {stats.companies}</div>
        <div>Placement Rate: {stats.rate}</div>
        <div>Avg. Salary: {stats.salary}</div>
      </div>

      <h3>Department-wise Placements</h3>
      <ul>
        {departments.map((dept, index) => (
          <li key={index}>{dept.name}: {dept.count}</li>
        ))}
      </ul>

      <h3>Top Recruiting Companies</h3>
      <ul>
        {companies.map((comp, index) => (
          <li key={index}>
            {comp.name}: {comp.placements} placements, Avg. Salary: {comp.salary}
          </li>
        ))}
      </ul>
    </div>
  );
}