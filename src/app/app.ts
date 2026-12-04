import { Component, computed, effect, signal } from '@angular/core';


interface Employee {
  id: number;
  name?: string | null;
  salary?: number | null;
  department?: string | null;
  active?: boolean;
}


@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Modernangular');
  value = 0;
  Data = signal(0);

  increment() {
    this.value = this.value + 1;
    console.log(this.value)
  }
  decrement() {
    this.value = this.value - 1;
    console.log(this.value)
  }

  //Signal
  decrementSignal() {
    this.Data.update((value) => value - 1);
  }

  incrementSignal() {
    this.Data.update((value) => value + 1);
  }



  // =====================================
  // 1. EMPLOYEE DATA
  // =====================================

  employees = signal<Employee[]>([
    { id: 1, name: 'Mani', salary: 50000, department: 'IT', active: true },
    { id: 2, name: 'Arun', salary: 60000, department: 'HR', active: true },
    { id: 3, name: 'Kumar', salary: 70000, department: 'IT', active: false },
    { id: 4, name: undefined, salary: 40000, department: 'Finance' },
    { id: 5, name: null, salary: null, department: 'HR' },
    { id: 6, name: '', salary: 30000, department: null }
  ]);

  // =====================================
  // 2. BASIC SIGNAL
  // =====================================

  count = signal(10);

  basicSignalExample() {

    console.log('Initial count:', this.count());

    this.count.set(20);

    console.log('After set:', this.count());

    this.count.update(value => value + 5);

    console.log('After update:', this.count());

    this.count.update(value => value * 2);

    console.log('After multiplication:', this.count());
  }

  // =====================================
  // 3. COMPUTED
  // =====================================

  doubleCount = computed(() => this.count() * 2);

  tripleCount = computed(() => this.count() * 3);

  computedExample() {

    console.log('Count:', this.count());
    console.log('Double:', this.doubleCount());
    console.log('Triple:', this.tripleCount());

    this.count.set(15);

    console.log('Updated Count:', this.count());
    console.log('Updated Double:', this.doubleCount());
    console.log('Updated Triple:', this.tripleCount());
  }

  // =====================================
  // 4. SEARCH EMPLOYEE
  // =====================================

  searchText = signal('');

  filteredEmployees = computed(() => {
  
    const search = this.searchText().trim().toLowerCase();
    console.log("search" + search);
    return this.employees().filter(emp =>
      (emp.name ?? '').toLowerCase().includes(search)
    );

  });

  searchExample() {

    this.searchText.set('man');

    console.log('Search: man');
    console.log(this.filteredEmployees());
 
    this.searchText.set('ar');

    console.log('Search: ar');
    console.log(this.filteredEmployees());

    this.searchText.set('');

    console.log('Search: empty');
    console.log(this.filteredEmployees());
  }

  // =====================================
  // 5. UNDEFINED / NULL / EMPTY
  // =====================================

  undefinedExample() {

    console.log('Undefined:', undefined);
    console.log('Null:', null);
    console.log('Empty string:', '');
    console.log('Zero:', 0);
    console.log('False:', false);

 
  }

  // =====================================
  // 6. EMPLOYEES WITHOUT NAME
  // =====================================

  employeesWithoutName = computed(() => {

    return this.employees().filter(emp =>
      !emp.name?.trim()
    );

  });

  missingNameExample() {

    console.log(
      'Employees without name:',
      this.employeesWithoutName()
    );
  }

  // =====================================
  // 7. FILTER BY SALARY
  // =====================================

  minSalary = signal(50000);

  highSalaryEmployees = computed(() => {

    return this.employees().filter(emp =>
      (emp.salary ?? 0) > this.minSalary()
    );

  });

  salaryFilterExample() {

    console.log('Minimum salary:', this.minSalary());
    console.log('High salary:', this.highSalaryEmployees());

    this.minSalary.set(60000);

    console.log('Changed minimum salary:', this.minSalary());
    console.log('Updated employees:', this.highSalaryEmployees());
  }

  // =====================================
  // 8. FILTER BY DEPARTMENT
  // =====================================

  selectedDepartment = signal('IT');

  departmentEmployees = computed(() => {

    return this.employees().filter(emp =>
      emp.department === this.selectedDepartment()
    );

  });

  departmentExample() {

    console.log('IT employees:', this.departmentEmployees());

    this.selectedDepartment.set('HR');

    console.log('HR employees:', this.departmentEmployees());
  }

  // =====================================
  // 9. MULTIPLE CONDITIONS
  // =====================================

  multiFilteredEmployees = computed(() => {

    const search = this.searchText().trim().toLowerCase();
    const department = this.selectedDepartment();

    return this.employees().filter(emp => {

      const name = (emp.name ?? '').toLowerCase();

      return (
        name.includes(search) &&
        emp.department === department
      );

    });

  });

  multipleConditionExample() {

    this.searchText.set('a');
    this.selectedDepartment.set('IT');

    console.log(
      'Multiple condition result:',
      this.multiFilteredEmployees()
    );
  }

  // =====================================
  // 10. SORT EMPLOYEES
  // =====================================

  sortOrder = signal<'asc' | 'desc'>('asc');

  sortedEmployees = computed(() => {

    return [...this.employees()].sort((a, b) => {

      const salaryA = a.salary ?? 0;
      const salaryB = b.salary ?? 0;

      return this.sortOrder() === 'asc'
        ? salaryA - salaryB
        : salaryB - salaryA;

    });

  });

  sortExample() {

    this.sortOrder.set('asc');

    console.log('Ascending:', this.sortedEmployees());

    this.sortOrder.set('desc');

    console.log('Descending:', this.sortedEmployees());
  }

  // =====================================
  // 11. TOTAL SALARY
  // =====================================

  totalSalary = computed(() => {

    return this.employees().reduce(
      (total, emp) => total + (emp.salary ?? 0),
      0
    );

  });

  totalSalaryExample() {

    console.log('Total salary:', this.totalSalary());
  }

  // =====================================
  // 12. AVERAGE SALARY
  // =====================================

  averageSalary = computed(() => {

    const list = this.employees();

    if (list.length === 0) {
      return 0;
    }

    const total = list.reduce(
      (sum, emp) => sum + (emp.salary ?? 0),
      0
    );

    return total / list.length;

  });

  averageSalaryExample() {

    console.log('Average salary:', this.averageSalary());
  }

  // =====================================
  // 13. FIND EMPLOYEE
  // =====================================

  selectedEmployeeId = signal<number | null>(1);

  selectedEmployee = computed(() => {

    return this.employees().find(
      emp => emp.id === this.selectedEmployeeId()
    ) ?? null;

  });

  findExample() {

    console.log('Selected employee:', this.selectedEmployee());

    this.selectedEmployeeId.set(100);

    console.log('Employee ID 100:', this.selectedEmployee());
  }

  // =====================================
  // 14. SOME AND EVERY
  // =====================================

  someEveryExample() {

    const employees = this.employees();

    const hasHighSalary = employees.some(
      emp => (emp.salary ?? 0) > 100000
    );

    const allHaveNames = employees.every(
      emp => !!emp.name?.trim()
    );

    console.log('Any high salary:', hasHighSalary);
    console.log('All have names:', allHaveNames);
  }

  // =====================================
  // 15. MAP EMPLOYEE NAMES
  // =====================================

  employeeNames = computed(() => {

    return this.employees().map(
      emp => emp.name ?? 'Unknown'
    );

  });

  mapExample() {

    console.log('Employee names:', this.employeeNames());
  }

  // =====================================
  // 16. COUNT BY DEPARTMENT
  // =====================================

  departmentCount = computed(() => {

    return this.employees().reduce(
      (result: Record<string, number>, emp) => {

        const department = emp.department ?? 'Unassigned';

        result[department] = (result[department] ?? 0) + 1;

        return result;

      },
      {}
    );

  });

  departmentCountExample() {

    console.log('Department count:', this.departmentCount());
  }

  // =====================================
  // 17. ADD EMPLOYEE
  // =====================================

  addEmployee() {

    const newEmployee: Employee = {
      id: 7,
      name: 'Ravi',
      salary: 45000,
      department: 'IT',
      active: true
    };

    this.employees.update(list => [
      ...list,
      newEmployee
    ]);

    console.log('After adding:', this.employees());
    console.log('New total salary:', this.totalSalary());
  }

  // =====================================
  // 18. UPDATE EMPLOYEE
  // =====================================

  updateEmployee(id: number, salary: number) {

    this.employees.update(list =>
      list.map(emp =>
        emp.id === id
          ? { ...emp, salary }
          : emp
      )
    );

    console.log('After update:', this.employees());
    console.log('Updated total salary:', this.totalSalary());
  }

  updateExample() {

    this.updateEmployee(1, 90000);
  }

  // =====================================
  // 19. DELETE EMPLOYEE
  // =====================================

  deleteEmployee(id: number) {

    this.employees.update(list =>
      list.filter(emp => emp.id !== id)
    );

    console.log('After deletion:', this.employees());
    console.log('Updated total salary:', this.totalSalary());
  }

  deleteExample() {

    this.deleteEmployee(2);
  }

  // =====================================
  // 20. EFFECT EXAMPLE
  // =====================================

  constructor() {

    effect(() => {

      console.log(
        'EFFECT: Count changed:',
        this.count()
      );

    });

  }

  // =====================================
  // 21. RUN ALL EXAMPLES
  // =====================================

  runAllExamples() {

    console.clear();

    console.log('========== ANGULAR SIGNALS ==========');

    this.basicSignalExample();

    this.computedExample();

    this.searchExample();

    this.undefinedExample();

    this.missingNameExample();

    this.salaryFilterExample();

    this.departmentExample();

    this.multipleConditionExample();

    this.sortExample();

    this.totalSalaryExample();

    this.averageSalaryExample();

    this.findExample();

    this.someEveryExample();

    this.mapExample();

    this.departmentCountExample();

    this.addEmployee();

    this.updateExample();

    this.deleteExample();

    console.log('========== COMPLETED ==========');
  }


}
