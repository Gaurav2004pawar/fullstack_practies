const employees = [
  { name: "John", salary: 30000 },
  { name: "Peter", salary: 40000 },
  { name: "Rahul", salary: 50000 }
];

function EmployeeReport() {
  // Total Salary using reduce()
  const totalSalary = employees.reduce(
    (total, { salary }) => total + salary,
    0
  );

  return (
    <div>
      <h2>Employee Report</h2>

      {/* Display Employee Names using map() */}
      {employees.map(({ name, salary }, index) => (
        <p key={index}>
          {`${name} - Salary: ₹${salary}`}
        </p>
      ))}

      <h3>{`Total Salary: ₹${totalSalary}`}</h3>
    </div>
  );
}

export default EmployeeReport;