export default function DashboardStudent({ name, email, applications, pending, successRate, job }) {
  return (
    <div className="dashboard">
      <header>
        <h1>Placement Management System</h1>
        <p>{name} | {email}</p>
      </header>

      <h2>Student Dashboard</h2>
      <p>Explore opportunities and track your applications.</p>

      <div className="stats">
        <div>Total Applications: {applications}</div>
        <div>Pending Responses: {pending}</div>
        <div>Success Rate: {successRate}% ✅</div>
      </div>

      <h3>Available Jobs</h3>
      <div className="job-card">
        <h4>{job.company}</h4>
        <p><strong>Location:</strong> {job.location}</p>
        <p><strong>Position:</strong> {job.position}</p>
        <p>{job.description}</p>
        <p><strong>Salary Range:</strong> {job.salary}</p>
        <button>Apply Now</button>
      </div>
    </div>
  );
}