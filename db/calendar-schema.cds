namespace team;

using {
    cuid,
    managed
} from '@sap/cds/common';


entity Employees : managed {
    key employeeId    : String(50) @assert.unique;
        name          : String(100);
        email         : String(100);
        phoneNo       : String(20);
        photo         : String;
        role          : String(50); // ADMIN | MANAGER | EMPLOYEE
        status        : String(40); // ACTIVE | INACTIVE
        dateOfJoining : Date;
        workLocation  : String(50);
        salary        : Decimal(15, 2);
        manager       : Association to Employees;

        // Shifts
        shifts        : Composition of many Shifts
                            on shifts.employee = $self;


}

entity Shifts : cuid, managed {
    employee      : Association to Employees;
    startDateTime : Timestamp;
    endDateTime   : Timestamp;
    duration      : Integer;
    status        : String(30); // CREATED | APPROVED | CANCELLED
}
