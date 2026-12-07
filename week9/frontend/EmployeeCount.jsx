import { useEffect, useState } from "react";

function EmployeeCount() {
    const [total, setTotal] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        async function getEmployeeCount() {
            try {
                const response = await fetch(
                    "http://localhost:5000/api/persons/count"
                );

                if (!response.ok) {
                    throw new Error(`Request failed: ${response.status}`);
                }

                const data = await response.json();

                if (typeof data.totalDocuments !== "number") {
                    throw new Error("The API returned an unexpected response.");
                }

                setTotal(data.totalDocuments);
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Could not load employee count."
                );
            }
        }

        getEmployeeCount();
    }, []);

    return (
        <section>
            <h2>Total Employees</h2>
            {error ? (
                <p role="alert">{error}</p>
            ) : total === null ? (
                <p>Loading...</p>
            ) : (
                <p>Total employees: {total}</p>
            )}
        </section>
    );
}

export default EmployeeCount;
