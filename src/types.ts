export type SprintWeeks = 2 | 3;
export interface Dev {
    id: number;
    name: string;
    daysOff: number;
    carryOver: number;
}

export interface SpringState {
    duration: SprintWeeks;
    holidays: number;
    velocityLastSprint: number;
    devs: Dev[];
}

export interface DevComputed extends Dev {
    rawCapacity: number;
    usableCapacity: number;
}

export interface SprintSummary {
    totalRawCapacity: number;
    totalUsableCapacity: number;
    totalCarryOver: number;
    velocityLastSprint: number;
    velocityThisSprint: number;
}