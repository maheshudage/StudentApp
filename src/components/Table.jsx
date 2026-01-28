import React from 'react'

const Table = ({std}) => {
  return (
    <>
        <table border="1">
            <thead>

              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Course</th>
              </tr>
            </thead>
            <tbody>
              {std.map(std =>
                <tr key={std.name}>
                  <td>{std.name}</td>
                  <td>{std.age}</td>
                  <td>{std.course}</td>
                </tr>
              )}
            </tbody>
        </table>
    </>
  )
}

export default Table