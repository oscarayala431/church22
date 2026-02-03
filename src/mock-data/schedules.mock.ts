import { SchedulesLst } from "@/interfaces/schedules.interface";

export const ListSchedules: SchedulesLst[] = [
  {
    title: "Martes - Sabado",
    hours: [
      {
        hour: "05:00",
        time: "PM",
      },
    ],
    type: "Misa Vespertina",
  },

  {
    title: "Domingo",
    hours: [
      {
        hour: "06:00",
        time: "AM",
      },
      {
        hour: "04:00",
        time: "PM",
      },
    ],
    type: "Misa Matutina - Vespertina",
  },

  {
    title: "1er Viernes de cada mes",
    hours: [
      {
        hour: "04:00",
        time: "PM",
      },
    ],
    type: "Confesiones",
  },
];
