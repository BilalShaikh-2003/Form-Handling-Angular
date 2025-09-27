import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';

export function commonPasswordValidator(control:AbstractControl):ValidationErrors|null
{
  let commonPasswords=["abcd","123","password"]
  
  if(control.value && commonPasswords.includes(control.value))
  {
    return {'commonPassword':true}
  }
  else
  {
    return null
  }

}

@Component({
  selector: 'app-form-handling2',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './form-handling2.html',
  styleUrl: './form-handling2.css'
})
export class FormHandling2 {


  userForm!:FormGroup;

  constructor(private formbuilder :FormBuilder)
  {
    this.userForm=this.formbuilder.group({
      name:['Messi', [Validators.required, Validators.minLength(3)]],
      email:['a@gmail.com', [Validators.email]],
      password:['', [Validators.required,commonPasswordValidator]]
    })
  }

  onSubmit()
  {
    console.log(this.userForm);
    
  }

}
