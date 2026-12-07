import { createContext, useContext, useState } from "react";

const initialTeachers = [
  {
    id: 1,
    fullName: "Olivia Bennett",
    email: "olivia.bennett@school.edu",
    phone: "+1 (555) 234-0187",
    gender: "Female",
    subject: "Mathematics",
    qualification: "M.Sc. Mathematics",
    address: "125 Maple Street, Springfield",
  },
  {
    id: 2,
    fullName: "Ethan Carter",
    email: "ethan.carter@school.edu",
    phone: "+1 (555) 718-0426",
    gender: "Male",
    subject: "English",
    qualification: "M.A. English Literature",
    address: "48 Oak Avenue, Springfield",
  },
  {
    id: 3,
    fullName: "Sophia Patel",
    email: "sophia.patel@school.edu",
    phone: "+1 (555) 302-6914",
    gender: "Female",
    subject: "Biology",
    qualification: "M.Ed. Science Education",
    address: "7 Cedar Lane, Springfield",
  },
];

const initialClasses = [
  {
    id: 1,
    name: "jss 1",
    teacherId: 1,
    subjects: ["English", "Mathematics", "Biology"],
    location: "ss1 library",
  },
  {
    id: 2,
    name: "jss 2",
    teacherId: 2,
    subjects: ["English", "Mathematics", "Chemistry"],
    location: "Chemistry Lab 1",
  },
  {
    id: 3,
    name: "jss 3",
    teacherId: 3,
    subjects: ["Biology", "Chemistry", "Physics"],
    location: "Science Lab 1",
  },
];

const initialStudents = [
  {
    id: 1,
    name: "Olivia Bennett",
    email: "olivia.bennett@school.edu",
    phone: "+1 (555) 012-3489",
    gender: "Female",
    age: "16",
    classId: 1,
    address: "24 Maple Street, ",
  },
  {
    id: 2,
    name: "Ethan Carter",
    email: "ethan.carter@school.edu",
    phone: "+1 (555) 018-7621",
    gender: "Male",
    age: "15",
    classId: 2,
    address: "8 Willow Lane, ",
  },
  {
    id: 3,
    name: "Sophia Martinez",
    email: "sophia.martinez@school.edu",
    phone: "+1 (555) 014-9056",
    gender: "Female",
    age: "17",
    classId: 3,
    address: "22  asadam",
  },
];

const SchoolDataContext = createContext(null);

export function SchoolDataProvider({ children }) {
  const [students, setStudents] = useState(initialStudents);
  const [teachers, setTeachers] = useState(initialTeachers);
  const [classes, setClasses] = useState(initialClasses);

  const saveClass = (classDetails, classId = null) => {
    const teacherId = classDetails.teacherId || null;
    setClasses((current) => {
      const savedClass =
        classId === null
          ? { ...classDetails, id: Date.now(), teacherId }
          : { ...classDetails, id: classId, teacherId };

      const updated = current.map((classroom) => {
        if (classroom.id === classId) return savedClass;
        if (teacherId && classroom.teacherId === teacherId) {
          return { ...classroom, teacherId: null };
        }
        return classroom;
      });

      return classId === null ? [...updated, savedClass] : updated;
    });
  };

  const removeClass = (classId) => {
    setClasses((current) =>
      current.filter((classroom) => classroom.id !== classId),
    );
    setStudents((current) =>
      current.map((student) =>
        student.classId === classId ? { ...student, classId: null } : student,
      ),
    );
  };

  const assignTeacher = (teacherId, classId) => {
    setClasses((current) =>
      current.map((classroom) => {
        if (classroom.id === classId) return { ...classroom, teacherId };
        if (classroom.teacherId === teacherId) {
          return { ...classroom, teacherId: null };
        }
        return classroom;
      }),
    );
  };

  const removeTeacher = (teacherId) => {
    setTeachers((current) =>
      current.filter((teacher) => teacher.id !== teacherId),
    );
    setClasses((current) =>
      current.map((classroom) =>
        classroom.teacherId === teacherId
          ? { ...classroom, teacherId: null }
          : classroom,
      ),
    );
  };

  return (
    <SchoolDataContext.Provider
      value={{
        students,
        setStudents,
        teachers,
        setTeachers,
        classes,
        saveClass,
        removeClass,
        assignTeacher,
        removeTeacher,
      }}
    >
      {children}
    </SchoolDataContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSchoolData() {
  const context = useContext(SchoolDataContext);
  if (!context) {
    throw new Error("useSchoolData must be used within a SchoolDataProvider");
  }
  return context;
}
