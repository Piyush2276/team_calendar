using team from '../db/calendar-schema';

service CalendarService {
    
    entity Employees as projection on team.Employees;
    entity Shifts as projection on team.Shifts;
    

}