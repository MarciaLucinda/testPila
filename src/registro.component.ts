import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { SupabaseService, Pila } from './supabase.service';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatSnackBarModule
  ],
  template: `
    <div class="container">
      <mat-card>
        <mat-card-header>
          <mat-card-title>Ejercicio Pila</mat-card-title>
        </mat-card-header>
        <mat-card-content>
        Pila actual:
          {{this.pila | json}}
          <br>          <br>
          <br>
          <hr>
        
          <br>
          <form #registroForm="ngForm" (ngSubmit)="registrar()">
           <p><strong>Nota:</strong> El valor ingresado en "push" se agregara de la pila</p>
           <mat-form-field appearance="outline" class="full-width">
              <mat-label>push</mat-label>
              <input matInput type="number" id="push" name="push" ngModel>
            </mat-form-field>

           <button mat-raised-button color="primary" type="button" (click)="Push(registroForm.value.push)"> 
              {{  'Push' }}
            </button>
            <div style="height: 16px;"></div>
             <hr>
             <p><strong>Nota:</strong> El valor ingresado en "pop" se eliminará de la pila, independientemente de su posición.</p>
 <mat-form-field appearance="outline" class="full-width">
              <mat-label>pop</mat-label>
              <input matInput type="number" id="pop" name="pop" ngModel>
            </mat-form-field>

           <button mat-raised-button color="primary" type="button" (click)="Pop(registroForm.value.pop)"> 
              {{  'Pop' }}
            </button>
   <div style="height: 16px;"></div>          
  <hr>
  <br>
   <button mat-raised-button color="primary" type="button" (click)="Peek()"> 
              {{  'Peek' }}
            </button>
             <p><strong>Nota:</strong> El botón "Peek" mostrará el último elemento añadido  sin eliminarlo en un snackbar</p>
     <div style="height: 16px;"></div>          
  <hr>
  <br>
    

            <button mat-raised-button color="primary" type="submit" >
              {{  'Get Max' }}
            </button>
             <p><strong>Nota:</strong> El botón "Get Max" mostrará el valor máximo actual en la pila en un snackbar</p>
        
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      padding: 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    mat-card {
      max-width: 500px;
      width: 100%;
      box-shadow: 0 8px 24px rgba(0,0,0,0.15);
    }

    mat-card-header {
      display: flex;
      justify-content: center;
      margin-bottom: 20px;
    }

    mat-card-title {
      font-size: 28px;
      font-weight: 600;
      color: #333;
    }

    .full-width {
      width: 100%;
      margin-bottom: 16px;
    }

    button {
      width: 100%;
      height: 48px;
      font-size: 16px;
      margin-top: 8px;
    }

    form {
      display: flex;
      flex-direction: column;
    }
  `]
})
export class RegistroComponent {
  pila : Pila[] = [];
  numeroMaximo : number = 0;
  constructor(
    private supabaseService: SupabaseService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.pila=[{id : 1}, {id : 500}, {id : 800}, {id : 300}, {id : 200}];
    this.numeroMaximo = Math.max(...this.pila.map(item => item.id));
  }

  async registrar() {
const maximo = Math.max(...this.pila.map(item => item.id));
console.log(maximo);
this.numeroMaximo = maximo;
this.snackBar.open(`El valor máximo en la pila es: ${maximo}`, 'Cerrar', {
  duration: 3000,
});
  }

async Peek() {
  if (this.pila.length > 0) {
    const top = this.pila[this.pila.length - 1];
    this.snackBar.open(`El último elemento añadido es: ${top.id}`, 'Cerrar', {
      duration: 3000,
    });
  } else {
    this.snackBar.open('La pila está vacía', 'Cerrar', {
      duration: 3000,
    });
  }
}

    async Push(pushValue : number) {
      console.log(pushValue);
    this.pila.push({id : pushValue});
  }

    async Pop(popValue : number) {
      console.log(popValue);
      this.pila.pop();
       this.pila= this.pila.filter(item => item.id !== popValue);
  }
}
