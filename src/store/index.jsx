import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export const useSystemEmployee = create(
  persist(
    (set, get) => ({
      List: [
        {
          id: 1,
          name: "John Doe",
          salary: 10000,
          email: "john.doe@example.com",
          birthDate: "10/10/1990",
          department: "IT",
          jobTitle: "IT",
        },
        {
          id: 2,
          name: "Jane Smith",
          salary: 20000,
          email: "jane.smith@example.com",
          birthDate: "10/10/1990",
          department: "Backend Developer",
          jobTitle: "Backend Developer",
        },
        {
          id: 3,
          name: "Jim Beam",
          salary: 30000,
          email: "jim.beam@example.com",
          birthDate: "10/10/1990",
          department: "Frontend Developer",
          jobTitle: "Frontend Developer",
        },
      ],
      setList: (list) => set({ List: list }),

      getEmployeeById: (id) => {
        let employee = get().List.find((employee) => employee.id == id);
        return employee;
      },

      removeEmployee: (id) =>
        set((state) => ({
          List: state.List.filter((el) => el.id !== id),
        })),
    }),
    {
      name: "employee-list",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
