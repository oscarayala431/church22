interface ScheduleHours {
  hour: string;
  time: string;
}

export interface SchedulesLst {
  title: string;
  hours: ScheduleHours[];
  type: string;
}
