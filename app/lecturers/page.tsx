"use client";

import CourseOverviewTable from "@components/courses/CourseOverviewTable";
import LecturerOverviewTable from "@components/lecturers/LecturerOverviewTable";
import LecturerService from "@services/LecturerService";
import { Lecturer } from "@types";
import { useState } from "react";

type DataResult = {
  data: Lecturer[] | null;
  error: string | null;
};

const getData = (): DataResult => {
  try {
    const lecturers = LecturerService.getAllLecturers();
    return { data: lecturers, error: null };
  } catch (error) {
    return { data: null, error: (error as Error).message };
  }
};

const LecturersPage = () => {
  //! This will be a communication point for the two objects that are located down the element tree aka (two tables )
  const [selectedLecturer, setSelectedLecturer] = useState<Lecturer | null>(
    null
  );

  const { data, error } = getData();

  return (
    <>
      <h1>Lecturers</h1>
      {data && data.length > 0 ? (
        <section>
          <LecturerOverviewTable
            lecturers={data}
            selectLecturer={setSelectedLecturer}
          />
        </section>
      ) : (
        <p>No lecturers data.</p>
      )}

      {selectedLecturer && selectedLecturer.courses && (
        <section className="mt-5">
          <h2 className="text-center">
            Courses taught by {selectedLecturer.user.firstName}
          </h2>
          <CourseOverviewTable lecturer={selectedLecturer} />
        </section>
      )}
    </>
  );
};

export default LecturersPage;
