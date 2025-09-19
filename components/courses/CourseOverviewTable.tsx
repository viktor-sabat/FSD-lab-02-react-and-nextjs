'use client';

import React from 'react';

const CourseOverviewTable: React.FC = () => {
  return (
    <>
      <table className="mt-4">
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Description</th>
            <th scope="col">Phase</th>
            <th scope="col">Credits</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>course.name</td>
            <td>course.description</td>
            <td>course.phase</td>
            <td>course.credits</td>
          </tr>
        </tbody>
      </table>
    </>
  );
};

export default CourseOverviewTable;
