import { useState } from "react"
import Navbar from "./Navbar"

function Dashboard() {

  const [todos] = useState([])

  return (
    <div>

      <Navbar />

      <div style={{ padding: "30px" }}>

        {/* HEADER */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <h2>Todos</h2>

          <button style={{
            background: "#1677ff",
            color: "white",
            border: "none",
            padding: "8px 14px",
            borderRadius: "6px",
            cursor: "pointer"
          }}>
            Add Todo
          </button>
        </div>

        {/* TABLE */}
        <table style={{
          width: "100%",
          marginTop: "20px",
          background: "white",
          borderCollapse: "collapse"
        }}>

          <thead>
            <tr>
              {["Title", "Location", "Description", "Due Date", "Status", "Created At", "Visibility"].map((h) => (
                <th key={h} style={{
                  padding: "15px",
                  textAlign: "left",
                  borderBottom: "1px solid #eee",
                  background: "#fafafa"
                }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            <tr>
              <td colSpan="7" style={{
                textAlign: "center",
                padding: "40px",
                color: "gray"
              }}>
                No data
              </td>
            </tr>
          </tbody>

        </table>

      </div>

    </div>
  )
}

export default Dashboard