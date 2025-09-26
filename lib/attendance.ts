import { IUser } from './user';
import { IEntityDates } from './date';

export interface IAttendance extends IEntityDates {
  /**
   * Attendance ID
   */
  id: string;

  /**
   * Attendance owner user ID
   */
  userId: string;

  /**
   * Target date for attendance
   */
  targetDate: Date;

  /**
   * Attendance related user
   */
  user: IUser | Promise<IUser>;
}

export interface ICreateAttendanceInput {
  /**
   * Attendance ID
   */
  userId: string;

  /**
   * Target date for attendance
   */
  targetDate: Date;
}

export interface ICreateUserAttendanceInput {
  /**
   * Target date for attendance
   */
  targetDate: Date;
}

export interface IAttendanceCount {
  date: Date;
  count: number;
}

export interface IAttendanceFilter {
  userId?: string;
  targetDateStart?: Date;
  targetDateEnd?: Date;
}

export interface IAttendanceAwardParams {
  /**
   * Time slot where the attendance award fell
   *
   * Array of start and end hours
   */
  slot: [string, string];

  /**
   * Total number of attendances matching the criteria
   */
  claimants: number;
}

export interface IComputedAttendanceAward extends IAttendanceAwardParams {
  /**
   * Amount of points awarded
   */
  points: number;
}

export interface IAttendanceAward extends IEntityDates {
  /**
   * Attendance award ID
   */
  id: string;

  /**
   * Attendance award user ID
   */
  userId: string;

  /**
   * Attendance award related attendance ID
   */
  attendanceId: string;

  /**
   * Attendance award date
   */
  date: Date;

  /**
   * Attendance award points
   */
  points: number;

  /**
   * Attendance award streak counter
   */
  streak: number;

  /**
   * Attendance award params
   */
  params: IAttendanceAwardParams;

  /**
   * Attendance award user
   */
  user: IUser | Promise<IUser>;

  /**
   * Attendance award related attendance
   */
  attendance: IAttendance | Promise<IAttendance>;
}

export interface IFilterAttendanceAwardCandidates {
  date: Date;
}

export interface IAttendanceAwardsFilter {
  /**
   * Attendance award user ID
   */
  userId?: string;

  /**
   * Attendance award date
   */
  date?: Date;
}
