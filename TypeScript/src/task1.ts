type UserRole = "Admin" | "Manager" | "Student" | "Guest";

function assignRole(role: UserRole): void {
    console.log(`User assigned role: ${role}`);
}

assignRole("Admin");
assignRole("Student");
