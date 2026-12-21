
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchEmployees } from "../features/employees/employeeThunks";

function EmployeeList() {

    const dispatch = useDispatch();

    const {
        employees,
        getLoading,
        getError
    } = useSelector(state => state.employees);

    useEffect(() => {
        dispatch(fetchEmployees());
    }, [dispatch]);

    if (getLoading) {
        return <h2>Loading employees...</h2>;
    }

    if (getError) {
        return <h2>Error: {getError}</h2>;
    }

    return (
        <div>
            <h1>Infobeans Employee Management Dashboard</h1>

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Gender</th>
                        <th>Age</th>
                        <th>Phone</th>
                        <th>Department</th>
                    </tr>
                </thead>

                <tbody>
                    {employees.map(employee => (
                        <tr key={employee.id}>
                            <td>{employee.id}</td>
                            <td>{employee.firstName}</td>
                            <td>{employee.lastName}</td>
                            <td>{employee.email}</td>
                            <td>{employee.gender}</td>
                            <td>{employee.age}</td>
                            <td>{employee.phone}</td>
                            <td>{employee.company?.department}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default EmployeeList;
