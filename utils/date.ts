export function getWeekIdForDate(date: Date): string {
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNum = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    const weekNo = Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
    return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

export function getWeeksForMonth(date: Date): string[] {
    const year = date.getFullYear();
    const month = date.getMonth();
    const weeks = new Set<string>();

    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);

    let currentDate = new Date(firstDayOfMonth);
    while (currentDate <= lastDayOfMonth) {
        weeks.add(getWeekIdForDate(currentDate));
        currentDate.setDate(currentDate.getDate() + 7);
    }
    
    // Ensure first and last day's weeks are included for edge cases
    weeks.add(getWeekIdForDate(firstDayOfMonth));
    weeks.add(getWeekIdForDate(lastDayOfMonth));


    return Array.from(weeks);
}

export const getMonthName = (monthIndex: number): string => {
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    return months[monthIndex];
};

export const DAYS_OF_WEEK_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
