export default function DashboardEmployer({ name, email, jobs }) {
  return (
    <div className="dashboard">
      <header>
        <h1>Placement Management System</h1>
        <p>{name} | {email}</p>
      </header>

      <h2>Employer Dashboard</h2>
      <p>Manage job postings and review applications.</p>

      <div className="stats">
        <div>Active Jobs: {jobs.length}</div>
        <div>Total Applications: {jobs.reduce((sum, job) => sum + job.applications, 0)}</div>
        <div>Pending Reviews: 2</div>
        <div>Successful Hires: 1</div>
      </div>

      <button>Post New Job</button>

      <h3>My Job Postings</h3>
      {jobs.map((job, index) => (
        <div key={index} className="job-card">
          <h4>{job.title}</h4>
          <p><strong>Department:</strong> {job.department}</p>
          <p><strong>Type:</strong> Full-time</p>
          <p><strong>Applications:</strong> {job.applications}</p>
          <p><strong>Status:</strong> Active</p>
          <p><strong>Posted Date:</strong> {job.date}</p>
          <button>View</button>
        </div>
      ))}
    </div>
  );
}