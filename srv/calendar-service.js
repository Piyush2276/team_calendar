module.exports = (srv) =>{

    const {Employees, Shifts } =srv.entities;

    // validate shift creation 
    srv.before ('CREATE',  Shifts, async (req) =>{
        const {startDate, endDate} = req.data;

        if(!startDate || ! endDate){
            req.err('Start date and End date required');
        }

        if(startDate > endDate){
            req.err('End date must be after Start date');
        }
    });

    //Validation for email and phoneNo.
    srv.before('CREATE', Employees, async(req) =>{
        const { email, phoneNo } = req.data;

        // Regex for email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            req.error(400, `Invalid email format: ${email}`);
        }

        // Regex for phone (e.g., Indian +91 format)
        const phoneRegex = /^\+91-\d{10}$/;
        if (!phoneRegex.test(phoneNo)) {
            req.error(400, "Invalid phone number format! Use +91-XXXXXXXXXX");
        }

    });


}