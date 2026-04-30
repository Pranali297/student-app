import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-student',
  standalone:true,
  imports: [FormsModule, CommonModule],
  templateUrl: './student.html',
  styleUrl: './student.css',
})
export class Student {
  student={
  name: 'Pranali',
  age: 22,
  course:'Msc'
  };
  isEligible:boolean=false;
  updateEligibilty()
  {
    this.isEligible=this.student.age>=18;
  }
  
  showAlert(){
    alert("Student Details submitted");
  }
}
